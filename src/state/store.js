const STORAGE_KEY = "lithos.studied.v1";

function loadStudied() {
  try {
    return new Set(JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]"));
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
    studied: loadStudied(),
    ...initial
  };
  const listeners = new Set();