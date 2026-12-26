import { filterSpecimens } from "./filter.js";

export function mountCatalog(store) {
  const listEl = document.getElementById("specimen-index");
  const counterEl = document.getElementById("studied-counter");
  const queryInput = document.getElementById("query-input");
  const clearQueryBtn = document.getElementById("clear-query");
  const tabsEl = document.getElementById("type-tabs");

  queryInput.addEventListener("input", (e) => {
    store.setState({ query: e.target.value });
  });

  clearQueryBtn.addEventListener("click", () => {
    queryInput.value = "";
    store.setState({ query: "" });
    queryInput.focus();
  });

  tabsEl.addEventListener("click", (e) => {
    const btn = e.target.closest("[data-type]");
    if (!btn) return;
    tabsEl.querySelectorAll(".tab").forEach((t) => {
      const active = t === btn;
      t.classList.toggle("active", active);
      t.setAttribute("aria-selected", String(active));
    });
    store.setState({ category: btn.dataset.type });
  });

  function render(state) {
    const visible = filterSpecimens(state.specimens, state);
    counterEl.textContent = `${state.studied.size} / ${state.specimens.length}`;

    clearQueryBtn.hidden = !state.query;
    listEl.replaceChildren();
    if (!visible.length) {
      const empty = document.createElement("li");
      empty.className = "index-item empty-state";
      empty.textContent = state.loading
        ? "Loading specimens..."
        : `No specimens match "${state.query || "the selected category"}".`;
      listEl.appendChild(empty);
      return;
    }

    visible.forEach((item) => {
      const li = document.createElement("li");
      li.className = "index-item" + (item.id === state.selectedId ? " selected" : "");
      li.setAttribute("role", "button");
      li.setAttribute("tabindex", "0");
      li.setAttribute("aria-current", item.id === state.selectedId ? "true" : "false");
      li.innerHTML = `
        <span class="dot" style="background:${item.swatch}"></span>
        <div>
          <strong>${item.name}</strong>
          <div style="font-size:0.78rem;color:var(--ink-dim)">${item.category} · H ${item.hardness}</div>
        </div>
        ${state.studied.has(item.id) ? `<span class="studied-mark">✓</span>` : ""}
      `;
      const selectItem = () => {
        store.markStudied(item.id);
        store.setState({ selectedId: item.id, mode: "inspector" });
        location.hash = `specimen=${encodeURIComponent(item.id)}`;
      };
      li.addEventListener("click", selectItem);
      li.addEventListener("keydown", (event) => {
        if (event.key === "Enter" || event.key === " ") {
          event.preventDefault();
          selectItem();
        }
      });
      listEl.appendChild(li);
    });
  }

  store.subscribe(render);
  return { render };
}