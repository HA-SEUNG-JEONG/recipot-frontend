import type { Metadata } from 'next';
import Link from 'next/link';
import { redirect } from 'next/navigation';
import { Photo } from '@/components/photo';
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
      <h1 className="mt-8 font-display text-3xl sm:text-4xl">
        {ENERGY_OPTIONS[energy].title} · 추천 {recipes.length}건
      </h1>
      <Link
        href={back}
        className="inline-block py-3 text-accent underline underline-offset-4"
      >
        재료 다시 고르기
      </Link>
      {recipes.length === 0 ? (
        <p className="border-t border-line py-10 text-muted">
          고른 재료가 들어간 요리를 찾지 못했어요. 재료를 바꾸거나 더
          골라보세요.
        </p>
      ) : (
        <ol className="mt-3 grid sm:grid-cols-2 sm:gap-x-6">
          {recipes.map((recipe, index) => {
            const lead = index === 0;
            return (
              <li
                key={recipe.id}
                className={`border-t border-line py-4 ${lead ? 'sm:col-span-2' : ''}`}
              >
                <Link
                  href={`/recipes/${recipe.id}`}
                  className={`group flex gap-4 ${lead ? 'flex-col sm:flex-row sm:items-end' : 'items-center'}`}
                >
                  <Photo
                    src={recipe.imageUrl}
                    sizes={lead ? '(min-width: 640px) 560px, 100vw' : '128px'}
                    preload={lead}
                    className={
                      lead
                        ? 'aspect-4/3 w-full sm:w-3/5'
                        : 'size-28 shrink-0 sm:size-32'
                    }
                  />
                  <div className="min-w-0 flex-1">
                    <h2
                      className={`font-display group-hover:text-accent ${lead ? 'text-3xl' : 'text-lg'}`}
                    >
                      {recipe.name}
                    </h2>
                    <p className="mt-1 text-sm text-muted">
                      {recipe.category} · 재료 {recipe.partCount}개
                    </p>
                    <p className="mt-2 text-sm font-semibold text-accent">
                      {recipe.matched.join(', ')}
                    </p>
                  </div>
                </Link>
              </li>
            );
          })}
        </ol>
      )}
    </>
  );
}
