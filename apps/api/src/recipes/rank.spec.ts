import { energyLevel, MAX_PARTS } from './energy-level.js';
import { rank } from './rank.js';

const recipe = (id: number, partCount: number, ingredientIds: number[]) => ({
  id,
  partCount,
  ingredientIds,
});

describe('energyLevel', () => {
  it('구간 경계를 지킨다', () => {
    expect(energyLevel(MAX_PARTS.low)).toBe('low');
    expect(energyLevel(MAX_PARTS.low + 1)).toBe('mid');
    expect(energyLevel(MAX_PARTS.mid)).toBe('mid');
    expect(energyLevel(MAX_PARTS.mid + 1)).toBe('high');
  });
});

describe('rank', () => {
  const ids = (list: { id: number }[]) => list.map((r) => r.id);

  it('겹치는 재료가 없으면 뺀다', () => {
    expect(rank([recipe(1, 5, [9])], [1, 2], 'low')).toEqual([]);
  });

  it('겹치는 재료 수가 난이도보다 앞선다', () => {
    const list = [recipe(1, 5, [1]), recipe(2, 15, [1, 2])];
    expect(ids(rank(list, [1, 2], 'low'))).toEqual([2, 1]);
  });

  it('겹치는 수가 같으면 기분에 맞는 난이도가 앞선다', () => {
    const list = [recipe(1, 5, [1]), recipe(2, 10, [1]), recipe(3, 15, [1])];
    expect(ids(rank(list, [1, 2], 'low'))).toEqual([1, 2, 3]);
    expect(ids(rank(list, [1, 2], 'mid'))[0]).toBe(2);
    expect(ids(rank(list, [1, 2], 'high'))).toEqual([3, 2, 1]);
  });

  it('같은 난이도 안에서는 low 는 적은 순, high 는 많은 순', () => {
    const list = [recipe(1, 7, [1]), recipe(2, 4, [1])];
    expect(ids(rank(list, [1], 'low'))).toEqual([2, 1]);
    const many = [recipe(1, 13, [1]), recipe(2, 18, [1])];
    expect(ids(rank(many, [1], 'high'))).toEqual([2, 1]);
  });

  it('최대 10건', () => {
    const list = Array.from({ length: 15 }, (_, i) => recipe(i, 3, [1]));
    expect(rank(list, [1], 'low')).toHaveLength(10);
  });
});
