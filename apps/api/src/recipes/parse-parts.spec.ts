import { INGREDIENTS } from './ingredients.js';
import { parseParts } from './parse-parts.js';

const parse = (text: string) => parseParts(text, INGREDIENTS).sort();

describe('parseParts', () => {
  it('양파와 파를 구분한다', () => {
    expect(parse('양파 10g(3×1cm)')).toEqual(['양파']);
    expect(parse('다진 대파 5g, 양파 1개')).toEqual(['양파', '파'].sort());
  });

  it('한 글자 이름이 다른 낱말 속에서 잡히지 않는다', () => {
    expect(parse('무염버터 5g, 파슬리 약간, 밤식초')).toEqual(['버터']);
    expect(parse('무 100g')).toEqual(['무']);
  });

  it('긴 이름을 먼저 맞춘다', () => {
    expect(parse('양배추 30g, 배추김치 50g')).toEqual(['김치', '양배추']);
  });

  it('양념은 뽑지 않고, 수식어가 붙은 재료는 잡는다', () => {
    expect(
      parse('●양념장 : \n고춧가루 4g, 저염간장 3g, 칵테일새우 20g(5마리)'),
    ).toEqual(['새우']);
  });

  it('사전 이름은 서로 겹치지 않는다', () => {
    const all = INGREDIENTS.flatMap((i) => [i.name, ...i.aliases]);
    expect(new Set(all).size).toBe(all.length);
  });
});
