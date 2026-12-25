export function mountInspector(store) {
  const container = document.getElementById("inspector-view");

  function render(state) {
    const item = state.specimens.find((s) => s.id === state.selectedId) || state.specimens[0];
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
          <div class="spec-box"><span>Mohs Hardness</span><strong>${item.hardness} / 10</strong></div>
          <div class="spec-box"><span>Luster / Fabric</span><strong>${item.luster}</strong></div>
          <div class="spec-box"><span>Streak</span><strong>${item.streak}</strong></div>
          <div class="spec-box"><span>Acid Test</span><strong>${item.acidTest}</strong></div>
        </div>
      </article>
    `;
  }

  store.subscribe(render);
  return { render };
}