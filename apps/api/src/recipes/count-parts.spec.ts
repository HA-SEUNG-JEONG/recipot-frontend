import { countParts } from './count-parts.js';

describe('countParts', () => {
  it('양념을 포함해 분량이 있는 재료를 센다', () => {
    expect(
      countParts('두부 50g, 간장 1큰술 / 고명 : 대추 10g\n소금 약간'),
    ).toBe(4);
  });

  it('제목 줄과 인분 표시는 세지 않는다', () => {
    expect(countParts('[ 2인분 ]\n새우두부계란찜\n연두부 75g')).toBe(1);
  });

  it('괄호 안과 분수의 쉼표·빗금은 나누지 않는다', () => {
    expect(countParts('연두부 75g(3/4모, 1팩), 달걀 1/2개')).toBe(2);
  });

  it('분수 문자(½, ¼)로 적은 분량도 센다', () => {
    expect(countParts('고추장(½Ts), 고춧가루(¼Ts), 꿀(⅓컵)')).toBe(3);
  });
});
