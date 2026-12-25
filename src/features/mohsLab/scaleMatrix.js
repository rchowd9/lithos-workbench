const MOHS_BENCHMARKS = [
  "Talc", "Gypsum", "Calcite", "Fluorite", "Apatite",
  "Orthoclase", "Quartz", "Topaz", "Corundum", "Diamond"
];

export function mountMohsLab(store) {
  const el = document.getElementById("mohs-lab");

  function render(state) {
    const item = state.specimens.find((s) => s.id === state.selectedId) || state.specimens[0];
    const target = item ? Math.round(item.hardness) : 0;

    el.innerHTML = `
      <div style="display:flex;justify-content:space-between;align-items:center">
        <span class="eyebrow">MOHS SCALE BENCHMARK</span>
        <span style="font-size:0.82rem;color:var(--ink-dim)">${item ? `${item.name} (~${item.hardness})` : ""}</span>
      </div>
      <div class="mohs-track">
        ${MOHS_BENCHMARKS.map((name, idx) => {
          const level = idx + 1;
          return `<div class="mohs-cell ${level === target ? "active" : ""}">${level}<br/>${name}</div>`;
        }).join("")}
      </div>
    `;
  }

  store.subscribe(render);
  return { render };
}