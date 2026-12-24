import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { redirect } from 'next/navigation';
import { ENERGY_OPTIONS, getRecommendations, isEnergy } from '@/lib/api';
import { MIN_INGREDIENTS, parseIds } from '@/lib/selection';

export const metadata: Metadata = { title: '추천 레시피' };

export default async function RecipesPage({
  searchParams,
}: PageProps<'/recipes'>) {
  const { energy, ingredientIds } = await searchParams;
  if (!isEnergy(energy)) redirect('/');
  const ids = parseIds(ingredientIds);
  if (ids.length < MIN_INGREDIENTS) redirect(`/ingredients?energy=${energy}`);

  const recipes = await getRecommendations(energy, ids);
  const back = `/ingredients?energy=${energy}&ingredientIds=${ids.join(',')}`;

  return (
    <>
      <h1 className="mt-4 text-2xl font-bold">
        {ENERGY_OPTIONS[energy].title} · 추천 {recipes.length}건
      </h1>
      <Link href={back} className="mt-1 inline-block text-accent underline">
        재료 다시 고르기
      </Link>
      {recipes.length === 0 ? (
        <p className="mt-10 text-center text-muted">
          고른 재료가 들어간 요리를 찾지 못했어요.
        </p>
      ) : (
        <ul className="mt-6 grid gap-4 sm:grid-cols-2">
          {recipes.map((recipe) => (
            <li key={recipe.id}>
              <Link
                href={`/recipes/${recipe.id}`}
                className="block h-full overflow-hidden rounded-2xl border border-line bg-surface hover:border-accent"
              >
                {recipe.imageUrl && (
                  <div className="relative aspect-4/3">
                    <Image
                      src={recipe.imageUrl}
                      alt=""
                      fill
                      sizes="(min-width: 640px) 50vw, 100vw"
                      className="object-cover"
                    />
                  </div>
                )}
                <div className="p-4">
                  <h2 className="font-bold">{recipe.name}</h2>
                  <p className="mt-1 text-sm text-muted">
                    {recipe.category} · 재료 {recipe.partCount}개
                  </p>
                  <p className="mt-2 text-sm text-accent">
                    {recipe.matched.join(', ')}
                  </p>
                </div>
              </Link>
            </li>
          ))}
        </ul>
      )}
    </>
  );
}
