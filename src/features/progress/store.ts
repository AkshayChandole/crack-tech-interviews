"use client";

import { useSyncExternalStore } from "react";

import {
  emptyProgress,
  parseProgress,
  type ProgressState,
  setFlag,
} from "./state";

// The progress store interface. Today it's backed by localStorage; an
// account-backed store can implement the same interface later.
export interface ProgressStore {
  getSnapshot(): ProgressState;
  subscribe(callback: () => void): () => void;
  setCompleted(id: string, completed: boolean): void;
  setBookmarked(id: string, bookmarked: boolean): void;
}

const KEY = "cti:progress";
const EVENT = "cti:progress-change";

export function createLocalProgressStore(storage: Storage): ProgressStore {
  // useSyncExternalStore needs a stable snapshot, so re-parse only when the
  // stored string changes.
  let cachedRaw: string | null | undefined;
  let cached = emptyProgress;

  const getSnapshot = () => {
    const raw = storage.getItem(KEY);
    if (raw !== cachedRaw) {
      cachedRaw = raw;
      cached = parseProgress(raw);
    }
    return cached;
  };

  const write = (next: ProgressState) => {
    storage.setItem(KEY, JSON.stringify(next));
    window.dispatchEvent(new Event(EVENT));
  };

  return {
    getSnapshot,
    subscribe(callback) {
      // "storage" fires when another tab changes the value.
      window.addEventListener("storage", callback);
      window.addEventListener(EVENT, callback);
      return () => {
        window.removeEventListener("storage", callback);
        window.removeEventListener(EVENT, callback);
      };
    },
    setCompleted: (id, completed) =>
      write(setFlag(getSnapshot(), "completed", id, completed)),
    setBookmarked: (id, bookmarked) =>
      write(setFlag(getSnapshot(), "bookmarked", id, bookmarked)),
  };
}

let store: ProgressStore | undefined;

function getStore() {
  store ??= createLocalProgressStore(window.localStorage);
  return store;
}

// Progress for client components. Renders as empty on the server and during
// hydration, then shows the stored state.
export function useProgress() {
  const state = useSyncExternalStore(
    (callback) => getStore().subscribe(callback),
    () => getStore().getSnapshot(),
    () => emptyProgress,
  );
  return {
    state,
    setCompleted: (id: string, on: boolean) => getStore().setCompleted(id, on),
    setBookmarked: (id: string, on: boolean) =>
      getStore().setBookmarked(id, on),
  };
}
