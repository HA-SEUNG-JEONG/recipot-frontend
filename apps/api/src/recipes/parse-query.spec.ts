import { parseRecommendQuery } from './parse-query.js';

describe('parseRecommendQuery', () => {
  it('정상 입력', () => {
    expect(parseRecommendQuery('low', '1,2,2')).toEqual({
      energy: 'low',
      ingredientIds: [1, 2],
    });
  });

  it.each([
    ['tired', '1,2'],
    ['low', '1'],
    ['low', '1,1'],
    ['low', '1,a'],
    ['low', ['1', '2']],
    ['low', Array.from({ length: 21 }, (_, i) => i + 1).join(',')],
  ])('거절: %s %s', (energy, ids) => {
    expect(() => parseRecommendQuery(energy, ids)).toThrow();
  });
});
