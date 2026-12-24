/**
 * 원본 재료 글에 적힌 재료 개수를 센다(양념 포함). 난이도 판단에 쓴다.
 * 쉼표·줄바꿈·`/` 로 나눈 조각 중 분량(숫자, 약간, 적당량)이 있는 것만 센다.
 */
export function countParts(partsText: string): number {
  return (
    partsText
      .replace(/\[[^\]]*\]|\d+\s*인분/g, ' ')
      // 괄호 안 쉼표·빗금은 나누지 않는다. 예: (3/4모), (10g, 다진 것)
      .replace(/\([^)]*\)/g, (group) => group.replace(/[,/]/g, ' '))
      // 숫자 사이의 빗금(1/2개)도 나누지 않는다
      .split(/[,\n]|(?<!\d)\/|\/(?!\d)/)
      .filter((part) => /[\d¼-¾⅐-⅞]|약간|적당/.test(part)).length
  );
}
