export const MIN_INGREDIENTS = 2;
export const MAX_INGREDIENTS = 20;

/** URL 의 ingredientIds 값을 id 목록으로 바꾼다. 잘못된 항목은 버린다. */
export function parseIds(value: unknown): number[] {
  if (typeof value !== 'string') return [];
  const ids = value
    .split(',')
    .filter((v) => /^\d{1,6}$/.test(v))
    .map(Number);
  return [...new Set(ids)].slice(0, MAX_INGREDIENTS);
}
