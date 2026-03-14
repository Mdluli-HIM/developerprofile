export function splitIntoColumns<T>(items: T[]) {
  const midpoint = Math.ceil(items.length / 2);
  return [items.slice(0, midpoint), items.slice(midpoint)] as const;
}

export function formatIndex(index: number) {
  return `${String(index + 1).padStart(2, "0")}/`;
}
