// Reader progress (completed and bookmarked items), stored as versioned JSON.
// Pure functions only; see store.ts for persistence.

export interface ProgressState {
  version: 1;
  // Item id → ISO date it was marked.
  completed: Record<string, string>;
  bookmarked: Record<string, string>;
}

export const emptyProgress: ProgressState = {
  version: 1,
  completed: {},
  bookmarked: {},
};

const isRecordOfStrings = (value: unknown): value is Record<string, string> =>
  typeof value === "object" &&
  value !== null &&
  !Array.isArray(value) &&
  Object.values(value).every((entry) => typeof entry === "string");

// Reads stored JSON. Anything unreadable or from an unknown version starts
// fresh rather than breaking the page. Future versions migrate here.
export function parseProgress(raw: string | null): ProgressState {
  if (!raw) return emptyProgress;
  try {
    const data = JSON.parse(raw) as Partial<ProgressState>;
    if (
      data.version === 1 &&
      isRecordOfStrings(data.completed) &&
      isRecordOfStrings(data.bookmarked)
    ) {
      return {
        version: 1,
        completed: data.completed,
        bookmarked: data.bookmarked,
      };
    }
  } catch {
    // Fall through to an empty state.
  }
  return emptyProgress;
}

export function setFlag(
  state: ProgressState,
  kind: "completed" | "bookmarked",
  id: string,
  on: boolean,
  now = new Date(),
): ProgressState {
  const entries = { ...state[kind] };
  if (on) entries[id] = now.toISOString().slice(0, 10);
  else delete entries[id];
  return { ...state, [kind]: entries };
}

// How many of `ids` are completed.
export function countCompleted(state: ProgressState, ids: string[]) {
  return ids.filter((id) => id in state.completed).length;
}
