import { filterSpecimens } from "./filter.js";

export function mountCatalog(store) {
  const listEl = document.getElementById("specimen-index");
  const counterEl = document.getElementById("studied-counter");
  const queryInput = document.getElementById("query-input");
  const tabsEl = document.getElementById("type-tabs");

  queryInput.addEventListener("input", (e) => {
    store.setState({ query: e.target.value });
  });

  tabsEl.addEventListener("click", (e) => {
    const btn = e.target.closest("[data-type]");
    if (!btn) return;
    tabsEl.querySelectorAll(".tab").forEach((t) => t.classList.toggle("active", t === btn));
    store.setState({ category: btn.dataset.type });
  });

  function render(state) {
    const visible = filterSpecimens(state.specimens, state);
    counterEl.textContent = `${state.studied.size} / ${state.specimens.length}`;

    listEl.innerHTML = visible.length
      ? ""
      : `<li class="index-item">No specimens match "${state.query}".</li>`;