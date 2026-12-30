import { beforeEach, describe, expect, it, vi } from "vitest";

import { createLocalProgressStore } from "@/features/progress/store";

// Minimal in-memory Storage for the Node test environment.
function memoryStorage(): Storage {
  const data = new Map<string, string>();
  return {
    get length() {
      return data.size;
    },
    clear: () => data.clear(),
    getItem: (key) => data.get(key) ?? null,
    key: (index) => [...data.keys()][index] ?? null,
    removeItem: (key) => void data.delete(key),
    setItem: (key, value) => void data.set(key, value),
  };
}

beforeEach(() => {
  vi.stubGlobal("window", new EventTarget());
});

describe("createLocalProgressStore", () => {
  it("persists completed and bookmarked items", () => {
    const storage = memoryStorage();
    const store = createLocalProgressStore(storage);
    store.setCompleted("sharding", true);
    store.setBookmarked("chat", true);

    // A new store over the same storage (e.g. after a reload) reads it back.
    const reloaded = createLocalProgressStore(storage).getSnapshot();
    expect(Object.keys(reloaded.completed)).toEqual(["sharding"]);
    expect(Object.keys(reloaded.bookmarked)).toEqual(["chat"]);
  });

  it("returns the same snapshot until the data changes", () => {
    const store = createLocalProgressStore(memoryStorage());
    const first = store.getSnapshot();
    expect(store.getSnapshot()).toBe(first);
    store.setCompleted("sharding", true);
    expect(store.getSnapshot()).not.toBe(first);
  });

  it("notifies subscribers on change and stops after unsubscribing", () => {
    const store = createLocalProgressStore(memoryStorage());
    const callback = vi.fn();
    const unsubscribe = store.subscribe(callback);
    store.setCompleted("sharding", true);
    expect(callback).toHaveBeenCalledTimes(1);
    unsubscribe();
    store.setCompleted("sharding", false);
    expect(callback).toHaveBeenCalledTimes(1);
  });

  it("recovers from corrupted storage", () => {
    const storage = memoryStorage();
    storage.setItem("cti:progress", "{broken");
    const store = createLocalProgressStore(storage);
    expect(store.getSnapshot().completed).toEqual({});
    store.setCompleted("sharding", true);
    expect(Object.keys(store.getSnapshot().completed)).toEqual(["sharding"]);
  });
});
