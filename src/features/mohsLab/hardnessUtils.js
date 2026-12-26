export const MOHS_BENCHMARKS = [
  "Talc",
  "Gypsum",
  "Calcite",
  "Fluorite",
  "Apatite",
  "Orthoclase",
  "Quartz",
  "Topaz",
  "Corundum",
  "Diamond"
];

export function getMohsLevel(hardness) {
  if (!Number.isFinite(hardness)) return 0;
  return Math.min(MOHS_BENCHMARKS.length, Math.max(1, Math.round(hardness)));
}
