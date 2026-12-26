export function getSelectedSpecimen(specimens = [], selectedId) {
  return specimens.find((item) => item.id === selectedId) || specimens[0] || null;
}

export function formatHardness(hardness) {
  if (!Number.isFinite(hardness)) return "Unknown";
  return `${Number.isInteger(hardness) ? hardness : hardness.toFixed(1)} / 10`;
}
