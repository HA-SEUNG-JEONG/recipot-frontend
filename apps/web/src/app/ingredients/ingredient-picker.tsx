'use client';

import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import type { Energy, Ingredient } from '@/lib/api';
import { MAX_INGREDIENTS, MIN_INGREDIENTS, parseIds } from '@/lib/selection';

export function IngredientPicker({
  energy,
  ingredients,
}: {
  energy: Energy;
  ingredients: Ingredient[];
}) {
  // 선택값은 URL 이 원본이라 새로고침·공유·뒤로가기에도 유지된다
  const selected = parseIds(useSearchParams().get('ingredientIds'));
  const query = `energy=${energy}&ingredientIds=${selected.join(',')}`;
  const ready = selected.length >= MIN_INGREDIENTS;

  const toggle = (id: number) => {
    const next = selected.includes(id)
      ? selected.filter((v) => v !== id)
      : [...selected, id].slice(0, MAX_INGREDIENTS);
    window.history.replaceState(
      null,
      '',
      `?energy=${energy}&ingredientIds=${next.join(',')}`,
    );
  };

  const groups = Map.groupBy(ingredients, (i) => i.group);

  return (
    <>
      {[...groups].map(([group, items]) => (
        <section key={group} className="mt-6">
          <h2 className="text-sm font-bold text-muted">{group}</h2>
          <ul className="mt-2 flex flex-wrap gap-2">
            {items.map(({ id, name }) => (
              <li key={id}>
                <button
                  type="button"
                  aria-pressed={selected.includes(id)}
                  onClick={() => toggle(id)}
                  className="rounded-full border border-line bg-surface px-4 py-2 aria-pressed:border-accent aria-pressed:bg-accent aria-pressed:text-surface"
                >
                  {name}
                </button>
              </li>
            ))}
          </ul>
        </section>
      ))}
      <div className="sticky bottom-0 mt-8 bg-canvas py-4">
        {ready ? (
          <Link
            href={`/recipes?${query}`}
            className="block rounded-xl bg-accent py-3 text-center font-bold text-surface"
          >
            레시피 보기 ({selected.length}개 선택)
          </Link>
        ) : (
          <button
            type="button"
            disabled
            className="block w-full rounded-xl bg-line py-3 font-bold text-muted"
          >
            {MIN_INGREDIENTS - selected.length}개 더 골라주세요
          </button>
        )}
      </div>
    </>
  );
}
