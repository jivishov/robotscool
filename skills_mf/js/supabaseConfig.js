/*
 * Supabase connection config for the optional parent account / cloud sync.
 *
 * The URL and anon key are PUBLIC by design — anyone visiting the site can read
 * them in the browser. Security is enforced entirely server-side by Row Level
 * Security (RLS): every row is scoped to auth.uid(), so the anon key alone can
 * read/write nothing until a parent signs in with Google. Do NOT put a service
 * role key here.
 *
 * Fill these in from your Supabase project (Phase 0): Project Settings -> API.
 * The matching server-side setup (tables, RLS policies, delete_own_account
 * RPC) is versioned in skills/supabase/schema.sql — run that first.
 * Until these are set, sign-in stays disabled and the app runs as a pure local
 * guest app (see authService.isConfigured()).
 */

export const SUPABASE_URL = "https://YOUR-PROJECT-REF.supabase.co";
export const SUPABASE_ANON_KEY = "YOUR-PUBLIC-ANON-KEY";

/* localStorage key supabase-js uses to persist the parent's session. Namespaced
   alongside our other robotscoolSkills.* keys and known to authService so a
   guest check never has to load the library. */
export const AUTH_STORAGE_KEY = "robotscoolSkills.supabaseAuth.v1";

/* The same-page query/hash location to restore after Google redirects here.
   The historical key name is retained so in-flight sign-ins from older builds
   continue to work. Kept in sessionStorage so it never outlives the flow. */
export const RETURN_HASH_KEY = "robotscoolSkills.signInReturnHash";
