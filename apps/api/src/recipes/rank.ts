import { ENERGIES, type Energy, energyLevel } from './energy-level.js';

export interface Rankable {
  id: number;
  partCount: number;
  ingredientIds: number[];
}

/**
 * 겹치는 재료 많은 순 → 기분에 맞는 난이도 → 재료 개수 → id.
 * 재료 개수는 high 일 때만 많은 쪽이 앞선다.
 */
export function rank<T extends Rankable>(
  recipes: T[],
  selectedIds: number[],
  energy: Energy,
  limit = 10,
): (T & { matchedIds: number[] })[] {
  const selected = new Set(selectedIds);
  const target = ENERGIES.indexOf(energy);
  const direction = energy === 'high' ? -1 : 1;
  const distance = (r: Rankable) =>
    Math.abs(ENERGIES.indexOf(energyLevel(r.partCount)) - target);

  return recipes
    .map((r) => ({
      ...r,
      matchedIds: r.ingredientIds.filter((id) => selected.has(id)),
    }))
    .filter((r) => r.matchedIds.length > 0)
    .sort(
      (a, b) =>
        b.matchedIds.length - a.matchedIds.length ||
        distance(a) - distance(b) ||
        direction * (a.partCount - b.partCount) ||
        a.id - b.id,
    )
    .slice(0, limit);
}
