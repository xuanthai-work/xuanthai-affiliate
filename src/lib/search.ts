export function normalize(text: string): string {
  return text.normalize('NFD').replace(/\p{M}/gu, '').toLowerCase().replace(/đ/g, 'd');
}

export function matches(title: string, query: string): boolean {
  const haystack = normalize(title);
  return normalize(query)
    .split(/\s+/)
    .every((word) => haystack.includes(word));
}
