"use client";

import { useSyncExternalStore } from "react";

// Reader preference for think-first prompts, kept in localStorage and synced
// across components and tabs. On by default.
const KEY = "cti:think-first";
const EVENT = "cti:think-first-change";

function subscribe(callback: () => void) {
  window.addEventListener("storage", callback);
  window.addEventListener(EVENT, callback);
  return () => {
    window.removeEventListener("storage", callback);
    window.removeEventListener(EVENT, callback);
  };
}

function getSnapshot() {
  return localStorage.getItem(KEY) !== "off";
}

export function useThinkFirstEnabled() {
  // Server render assumes "on" so prompts are in the static HTML.
  return useSyncExternalStore(subscribe, getSnapshot, () => true);
}

export function setThinkFirstEnabled(enabled: boolean) {
  localStorage.setItem(KEY, enabled ? "on" : "off");
  window.dispatchEvent(new Event(EVENT));
}
