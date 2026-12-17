/*
 * Arcade progress store instance + sync seam.
 *
 * Wraps the shared, READ-ONLY engine store (../../js/skills/progressStore.js)
 * with a localStorage adapter that notifies a single listener whenever the
 * canonical progress blob (STORAGE_KEY) is persisted. The optional cloud sync
 * engine subscribes here; when nobody subscribes this behaves exactly like the
 * plain store, so guest mode is byte-for-byte unchanged.
 *
 * Every arcade module MUST import `progressStore` from here (not straight from
 * the engine) so their writes flow through the same adapter and reach the
 * listener. Pattern mirrors theme-sandbox/js/progress-store.js.
 */

import { STORAGE_KEY, createProgressStore } from "../../js/skills/progressStore.js";

export { STORAGE_KEY };

let onPersist = null;

/* Register (or clear) the single persist listener. Called by syncEngine.start.
   Fired for every write to the canonical progress key, including the
   write-on-read inside getProgress(). Kept synchronous and swallow-safe so a
   listener error can never corrupt a localStorage write. */
export function setPersistListener(fn) {
  onPersist = typeof fn === "function" ? fn : null;
}

function notify() {
  if (!onPersist) return;
  try {
    onPersist();
  } catch (error) {
    console.warn("Skills sync persist listener failed:", error);
  }
}

function storageBackend() {
  if (typeof window !== "undefined" && window.localStorage) return window.localStorage;
  const memory = new Map();
  return {
    getItem: (key) => (memory.has(key) ? memory.get(key) : null),
    setItem: (key, value) => memory.set(key, String(value)),
    removeItem: (key) => memory.delete(key)
  };
}

const backend = storageBackend();

const adapter = {
  getItem(key) {
    return backend.getItem(key);
  },
  setItem(key, value) {
    backend.setItem(key, value);
    if (key === STORAGE_KEY) notify();
  },
  removeItem(key) {
    backend.removeItem(key);
    if (key === STORAGE_KEY) notify();
  }
};

export const progressStore = createProgressStore(adapter);
