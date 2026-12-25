export function filterSpecimens(specimens, { query = "", category = "all" }) {
  const q = query.trim().toLowerCase();
  return specimens.filter((item) => {
    const matchesCategory = category === "all" || item.category === category;
    if (!matchesCategory) return false;
    if (!q) return true;
    return [item.name, item.formula, item.luster, item.category]
      .join(" ")
      .toLowerCase()
      .includes(q);
  });
}