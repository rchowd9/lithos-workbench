import { formatHardness, getSelectedSpecimen } from "./specimenUtils.js";

export function mountInspector(store) {
  const container = document.getElementById("inspector-view");

  function render(state) {
    const item = getSelectedSpecimen(state.specimens, state.selectedId);
    if (!item) return;

    container.innerHTML = `
      <article class="dossier">
        <div class="dossier-top">
          <div class="swatch-lg" style="background:${item.swatch}"></div>
          <div>
            <p class="eyebrow">${item.category}</p>
            <h2>${item.name}</h2>
            <p style="color:var(--ink-dim)">${item.formula}</p>
          </div>
        </div>
        <p>${item.description}</p>
        <div class="spec-matrix">
          <div class="spec-box"><span>Mohs Hardness</span><strong>${formatHardness(item.hardness)}</strong></div>
          <div class="spec-box"><span>Luster / Fabric</span><strong>${item.luster}</strong></div>
          <div class="spec-box"><span>Streak</span><strong>${item.streak}</strong></div>
          <div class="spec-box"><span>Acid Test</span><strong>${item.acidTest}</strong></div>
        </div>
        <button id="mark-studied" class="primary-btn studied-btn" type="button" ${state.studied.has(item.id) ? "disabled" : ""}>
          ${state.studied.has(item.id) ? "Studied" : "Mark as studied"}
        </button>
      </article>
    `;
    container.querySelector("#mark-studied").addEventListener("click", () => {
      store.markStudied(item.id);
    });
  }

  store.subscribe(render);
  return { render };
}