const STORAGE_KEY = "lithos.studied.v1";

function loadStudied() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]");
    return new Set(Array.isArray(saved) ? saved : []);
  } catch {
    return new Set();
  }
}

export function createStore(initial = {}) {
  const state = {
    specimens: [],
    quiz: [],
    query: "",
    category: "all",
    selectedId: null,
    mode: "inspector",
    loading: true,
    error: null,
    studied: loadStudied(),
    ...initial
  };
  const listeners = new Set();

  return {
    getState: () => state,
    subscribe(fn) {
      listeners.add(fn);
      return () => listeners.delete(fn);
    },
    setState(patch) {
      Object.assign(state, patch);
      listeners.forEach((fn) => fn(state));
    },
    markStudied(id) {
      if (!id || state.studied.has(id)) return;
      state.studied.add(id);
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify([...state.studied]));
      } catch {
        // Ignore storage quota errors
      }
      listeners.forEach((fn) => fn(state));
    }
  };
}