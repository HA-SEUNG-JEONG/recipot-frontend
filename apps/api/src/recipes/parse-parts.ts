import type { IngredientEntry } from './ingredients.js';

/**
 * 원본 재료 글(RCP_PARTS_DTLS)에서 사전에 있는 주재료 이름을 뽑는다.
 * 긴 이름부터 맞추고, 한 글자 이름(파, 무, 게 등)은 낱말 전체가 같을 때만 인정한다.
 */
export function parseParts(
  partsText: string,
  dictionary: IngredientEntry[],
): string[] {
  const candidates = dictionary
    .flatMap(({ name, aliases }) =>
      [name, ...aliases].map((alias) => ({ alias, name })),
    )
    .sort((a, b) => b.alias.length - a.alias.length);

  const words = partsText
    .replace(/\([^)]*\)|\[[^\]]*\]/g, ' ')
    .split(/[^가-힣]+/)
    .filter(Boolean);

  const found = new Set<string>();
  for (const word of words) {
    const match = candidates.find(({ alias }) =>
      alias.length === 1 ? word === alias : word.endsWith(alias),
    );
    if (match) found.add(match.name);
  }
  return [...found];
}
