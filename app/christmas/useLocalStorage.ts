"use client";

import { useCallback, useMemo, useSyncExternalStore } from "react";

/* In-memory fallback so the page still works if localStorage is blocked (private mode, etc.) */
const memory = new Map<string, string | null>();
const listeners = new Map<string, Set<() => void>>();

function read(key: string): string | null {
  if (memory.has(key)) return memory.get(key) ?? null;
  try {
    return window.localStorage.getItem(key);
  } catch {
    return memory.get(key) ?? null;
  }
}

function write(key: string, value: string | null) {
  try {
    if (value === null) window.localStorage.removeItem(key);
    else window.localStorage.setItem(key, value);
    memory.delete(key);
  } catch {
    /* Preserve changes even if reading works but writing fails. */
    memory.set(key, value);
  }
  window.dispatchEvent(new CustomEvent("christmas-storage-status", { detail: !memory.has(key) }));
  listeners.get(key)?.forEach((l) => l());
}

/**
 * localStorage that is safe for SSR + hydration (useSyncExternalStore).
 * The server render always uses the parser's default (parse(null)); the client
 * then switches to the saved value without a hydration mismatch.
 * `parse` must be a stable (module-level) function.
 */
export function useLocalStorage<T>(key: string, parse: (raw: string | null) => T) {
  const subscribe = useCallback(
    (cb: () => void) => {
      let set = listeners.get(key);
      if (!set) {
        set = new Set();
        listeners.set(key, set);
      }
      set.add(cb);
      const onStorage = (e: StorageEvent) => {
        if ((e.key === key || e.key === null) && !memory.has(key)) cb();
      };
      window.addEventListener("storage", onStorage); // updates from other tabs
      return () => {
        set.delete(cb);
        window.removeEventListener("storage", onStorage);
      };
    },
    [key]
  );

  const raw = useSyncExternalStore(subscribe, () => read(key), () => null);
  const value = useMemo(() => parse(raw), [raw, parse]);

  const setValue = useCallback(
    (next: T | ((prev: T) => T)) => {
      const prev = parse(read(key));
      const resolved = typeof next === "function" ? (next as (p: T) => T)(prev) : next;
      write(key, JSON.stringify(resolved));
    },
    [key, parse]
  );

  const reset = useCallback(() => write(key, null), [key]);

  return [value, setValue, reset] as const;
}

const noopSubscribe = () => () => {};

/** false on the server and during hydration, true afterwards */
export function useHydrated() {
  return useSyncExternalStore(noopSubscribe, () => true, () => false);
}
