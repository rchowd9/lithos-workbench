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

      visible.forEach((item) => {
      const li = document.createElement("li");
      li.className = "index-item" + (item.id === state.selectedId ? " selected" : "");
      li.innerHTML = `
        <span class="dot" style="background:${item.swatch}"></span>
        <div>
          <strong>${item.name}</strong>
          <div style="font-size:0.78rem;color:var(--ink-dim)">${item.category} · H ${item.hardness}</div>
        </div>
        ${state.studied.has(item.id) ? `<span class="studied-mark">✓</span>` : ""}
      `;
      li.addEventListener("click", () => {
        store.markStudied(item.id);
        store.setState({ selectedId: item.id, mode: "inspector" });
        location.hash = `specimen=${encodeURIComponent(item.id)}`;
      });
      listEl.appendChild(li);
    });
  }

  store.subscribe(render);
  return { render };
}