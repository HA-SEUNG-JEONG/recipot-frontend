import { fromSource } from './from-source.js';

describe('fromSource', () => {
  const result = fromSource({
    RCP_SEQ: '28',
    RCP_NM: '새우 두부 계란찜',
    ATT_FILE_NO_MAIN: 'http://www.foodsafetykorea.go.kr/a.png',
    MANUAL01: '1. 새우를 데쳐 건진다.a',
    MANUAL02: '',
    MANUAL03: '3. 찜기에 넣고\n10분 찐다.c',
    INFO_ENG: '220',
    INFO_NA: '',
  });

  it('빈 단계를 빼고 번호와 사진 표시를 지운다', () => {
    expect(result.stepCount).toBe(2);
    expect(result.steps.map((s) => [s.order, s.text])).toEqual([
      [1, '새우를 데쳐 건진다.'],
      [2, '찜기에 넣고 10분 찐다.'],
    ]);
  });

  it('사진 주소는 https 로, 빈 값은 null 로 둔다', () => {
    expect(result.imageUrl).toBe('https://www.foodsafetykorea.go.kr/a.png');
    expect(result.kcal).toBe(220);
    expect(result.sodium).toBeNull();
  });
});
