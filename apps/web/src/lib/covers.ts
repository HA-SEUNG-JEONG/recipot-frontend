import { type Energy, getIngredients, getRecommendations } from '@/lib/api';

const STAPLES = ['달걀', '양파', '두부'];
const ENERGIES: Energy[] = ['low', 'mid', 'high'];

/** 첫 화면 사진. 흔한 재료의 추천 결과에서 기분마다 한 장씩 고른다. */
export async function getCovers(): Promise<
  Partial<Record<Energy, { src: string; name: string }>>
> {
  try {
    const ids = (await getIngredients())
      .filter((i) => STAPLES.includes(i.name))
      .map((i) => i.id);
    const lists = await Promise.all(
      ENERGIES.map((energy) => getRecommendations(energy, ids)),
    );
    const covers: Partial<Record<Energy, { src: string; name: string }>> = {};
    const used = new Set<number>();
    ENERGIES.forEach((energy, i) => {
      const recipe = lists[i].find((r) => r.imageUrl && !used.has(r.id));
      if (!recipe?.imageUrl) return;
      used.add(recipe.id);
      covers[energy] = { src: recipe.imageUrl, name: recipe.name };
    });
    return covers;
  } catch {
    // API 가 없어도 기분 선택은 되어야 한다
    return {};
  }
}
