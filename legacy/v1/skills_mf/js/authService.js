/*
 * Optional parent authentication (Sign in with Google) for RobotScool Skills.
 *
 * Design rules that keep guest mode a true zero-cost path:
 *   - No top-level import of the (heavy) supabase bundle. It is dynamically
 *     imported only inside getClient(), which only runs when a session already
 *     exists or the parent clicks sign-in. app.js can static-import THIS module
 *     freely because it stays tiny until getClient() is called.
 *   - boot() returns immediately for guests without touching the network.
 *
 * Auth is parent-only (Google). No child PII is ever sent here — child profiles
 * are synced by syncEngine as nickname + age band under the parent's account.
 */

import { SUPABASE_URL, SUPABASE_ANON_KEY, AUTH_STORAGE_KEY, RETURN_HASH_KEY } from "./supabaseConfig.js";

// Vendored, self-contained ESM build (see skills/js/vendor/). Uses a .js
// extension (not .mjs) so every static host — including python's dev
// http.server — serves it with a JavaScript MIME type; browsers reject module
// imports served as text/plain.
const VENDOR_URL = "./vendor/supabase-js-2.js";

let clientPromise = null;
let currentSession = null;
const listeners = new Set();

/* True only when real Supabase credentials have been filled in. When false the
   whole account feature is inert and the app is a pure local guest app. */
export function isConfigured() {
  return (
    typeof SUPABASE_URL === "string" &&
    SUPABASE_URL.startsWith("https://") &&
    !SUPABASE_URL.includes("YOUR-PROJECT-REF") &&
    typeof SUPABASE_ANON_KEY === "string" &&
    SUPABASE_ANON_KEY.length > 20 &&
    !SUPABASE_ANON_KEY.includes("YOUR-PUBLIC")
  );
}

/* Pure localStorage probe — no library load, no network. This is the guard that
   makes guest mode free: if there is no stored session and no OAuth code in the
   URL, boot() never imports the bundle. */
export function hasStoredSession() {
  try {
    return window.localStorage.getItem(AUTH_STORAGE_KEY) !== null;
  } catch {
    return false;
  }
}

export function hasAuthCodeInUrl() {
  try {
    const params = new URLSearchParams(window.location.search);
    return params.has("code") || params.has("error") || params.has("error_code") || params.has("error_description");
  } catch {
    return false;
  }
}

/* Resolve a saved pre-OAuth location without permitting an origin or pathname
   change. The value is session-scoped, but validating it here also makes a
   corrupted value harmless. Older builds stored a hash only; those values
   remain valid. */
function safeReturnLocation(value) {
  if (!value) return "";
  try {
    const base = window.location.origin + window.location.pathname;
    const target = new URL(String(value), base);
    if (target.origin !== window.location.origin || target.pathname !== window.location.pathname) return "";
    return target.search + target.hash;
  } catch {
    return "";
  }
}

function callbackLocationWithoutAuthParams() {
  const params = new URLSearchParams(window.location.search);
  for (const name of ["code", "error", "error_code", "error_description"]) params.delete(name);
  const search = params.toString();
  return (search ? `?${search}` : "") + (window.location.hash || "");
}

/* Lazily create (once) the Supabase client with a PKCE, self-refreshing,
   URL-detecting auth config. Exported so syncEngine reuses the same instance
   (and its authenticated session) rather than creating a second client. */
export async function getClient() {
  if (!clientPromise) {
    clientPromise = (async () => {
      const mod = await import(VENDOR_URL);
      const createClient = mod.createClient || (mod.default && mod.default.createClient);
      if (typeof createClient !== "function") {
        throw new Error("supabase-js bundle did not export createClient");
      }
      return createClient(SUPABASE_URL, SUPABASE_ANON_KEY, {
        auth: {
          flowType: "pkce",
          detectSessionInUrl: true,
          persistSession: true,
          autoRefreshToken: true,
          storageKey: AUTH_STORAGE_KEY
        }
      });
    })().catch((error) => {
      // A transient asset failure must not permanently poison future sign-in
      // attempts in this page session.
      clientPromise = null;
      throw error;
    });
  }
  return clientPromise;
}

function emit(type, session) {
  for (const cb of listeners) {
    try {
      cb(type, session);
    } catch (error) {
      console.warn("auth listener failed:", error);
    }
  }
}

/* Subscribe to "signed-in" / "signed-out" transitions. Returns an unsubscribe. */
export function onChange(cb) {
  listeners.add(cb);
  return () => listeners.delete(cb);
}

/*
 * The single entry app.js awaits during init(). Fast, network-free, and
 * side-effect-free for guests. For a returning/authenticating parent it loads
 * the client, completes any PKCE code exchange, tidies the URL, restores the
 * pre-sign-in hash route, and wires auth-change events.
 *
 * Returns { session, error } — error is a human-readable string (e.g. the
 * parent cancelled at Google) or null. Never throws.
 */
export async function boot() {
  if (!isConfigured()) return { session: null, error: null };
  if (!hasStoredSession() && !hasAuthCodeInUrl()) return { session: null, error: null };

  let session = null;
  let errorText = null;

  const params = new URLSearchParams(window.location.search);
  const oauthError = params.get("error_description") || params.get("error");
  if (oauthError) errorText = String(oauthError);

  try {
    const client = await getClient();
    // detectSessionInUrl performs the ?code= -> session exchange during init;
    // getSession() resolves after that completes.
    const { data, error } = await client.auth.getSession();
    session = (data && data.session) || null;
    if (error && !errorText) errorText = error.message || String(error);

    client.auth.onAuthStateChange((event, sess) => {
      currentSession = sess || null;
      if (event === "SIGNED_OUT" || !sess) emit("signed-out", null);
      else emit("signed-in", sess);
    });
  } catch (error) {
    if (!errorText) errorText = error && error.message ? error.message : "Sign-in could not be restored.";
  }

  // Strip the OAuth query params and restore the exact same-page mission/hash
  // route we left from.
  if (hasAuthCodeInUrl()) {
    let returnLocation = "";
    try {
      returnLocation = safeReturnLocation(window.sessionStorage.getItem(RETURN_HASH_KEY));
      window.sessionStorage.removeItem(RETURN_HASH_KEY);
    } catch { /* sessionStorage may be unavailable */ }
    const cleanLocation = returnLocation || callbackLocationWithoutAuthParams();
    try {
      window.history.replaceState(null, "", window.location.pathname + cleanLocation);
    } catch { /* replaceState may be blocked (file://) — harmless */ }
  }

  currentSession = session;
  return { session, error: errorText };
}

export function getSession() {
  return currentSession;
}

export function getUser() {
  return currentSession && currentSession.user ? currentSession.user : null;
}

export function getEmail() {
  const user = getUser();
  return user && user.email ? user.email : null;
}

export function isSignedIn() {
  return Boolean(currentSession);
}

/* Full-page redirect to Google. Saves the current same-page query/hash route so
   boot() can return to a forged mission or the Parent Zone without putting app
   query parameters into the OAuth callback URL. */
export async function signInWithGoogle() {
  if (!isConfigured()) throw new Error("Accounts are not configured for this build.");
  try {
    window.sessionStorage.setItem(RETURN_HASH_KEY, window.location.search + window.location.hash);
  } catch { /* non-fatal */ }
  const client = await getClient();
  const redirectTo = window.location.origin + window.location.pathname;
  const { error } = await client.auth.signInWithOAuth({
    provider: "google",
    options: { redirectTo }
  });
  if (error) throw error;
}

/* Local sign-out only: does not revoke sessions on other devices and never
   touches local progress. Cloud data stays intact for the next sign-in. */
export async function signOut() {
  if (!clientPromise) return;
  try {
    const client = await getClient();
    await client.auth.signOut({ scope: "local" });
  } catch (error) {
    console.warn("sign-out failed:", error);
  }
  currentSession = null;
  emit("signed-out", null);
}

/* Self-serve account deletion via the security-definer RPC (wipes the parent's
   rows and their auth.users record — see skills/supabase/schema.sql). Local
   progress is untouched — the parent keeps playing as a guest. */
export async function deleteAccount() {
  if (!currentSession) throw new Error("Not signed in.");
  const client = await getClient();
  const { error } = await client.rpc("delete_own_account");
  if (error) throw error;
  // The server-side user is gone; retire the local session too. signOut stops
  // the client's auto-refresh timer so the dead session can never be written
  // back to localStorage after the removeItem below.
  try {
    await client.auth.signOut({ scope: "local" });
  } catch { /* the user row is already deleted; a failed logout is harmless */ }
  try {
    window.localStorage.removeItem(AUTH_STORAGE_KEY);
  } catch { /* non-fatal */ }
  currentSession = null;
  emit("signed-out", null);
}
