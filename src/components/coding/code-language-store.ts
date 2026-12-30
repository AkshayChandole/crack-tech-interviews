"use client";

import { useSyncExternalStore } from "react";

import type { CodeLanguage } from "@/lib/content/coding";

// The reader's solution language, kept in localStorage so every code block on
// every page follows one choice, synced across components and tabs.
const KEY = "cti:code-language";
const EVENT = "cti:code-language-change";
const DEFAULT: CodeLanguage = "cpp";

function subscribe(callback: () => void) {
  window.addEventListener("storage", callback);
  window.addEventListener(EVENT, callback);
  return () => {
    window.removeEventListener("storage", callback);
    window.removeEventListener(EVENT, callback);
  };
}

function getSnapshot(): CodeLanguage {
  return localStorage.getItem(KEY) === "python" ? "python" : DEFAULT;
}

export function useCodeLanguage(): CodeLanguage {
  // The server renders the default; the stored choice applies after hydration.
  return useSyncExternalStore(subscribe, getSnapshot, () => DEFAULT);
}

export function setCodeLanguage(language: CodeLanguage) {
  localStorage.setItem(KEY, language);
  window.dispatchEvent(new Event(EVENT));
}
