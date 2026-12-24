'use client';

import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import { useState } from 'react';
import type { Energy, Ingredient } from '@/lib/api';
import { MAX_INGREDIENTS, MIN_INGREDIENTS, parseIds } from '@/lib/selection';

const STAPLES = [
  '달걀',
  '양파',
  '두부',
  '감자',
  '돼지고기',
  '닭고기',
  '김치',
  '파',
];
const STAPLE_GROUP = '냉장고 단골';

export function IngredientPicker({
  energy,
  ingredients,
}: {
  energy: Energy;
  ingredients: Ingredient[];
}) {
  // 선택값은 URL 이 원본이라 새로고침·공유·뒤로가기에도 유지된다
  const known = new Map(ingredients.map((i) => [i.id, i]));
  const selected = parseIds(useSearchParams().get('ingredientIds')).filter(
    (id) => known.has(id),
  );
  const [keyword, setKeyword] = useState('');
  const query = `energy=${energy}&ingredientIds=${selected.join(',')}`;
  const ready = selected.length >= MIN_INGREDIENTS;
  const full = selected.length >= MAX_INGREDIENTS;

  const toggle = (id: number) => {
    // 다시 그리기 전에 연달아 눌러도 앞의 선택이 사라지지 않게 지금 URL 을 읽는다
    const current = parseIds(
      new URLSearchParams(window.location.search).get('ingredientIds'),
    ).filter((v) => known.has(v));
    const next = current.includes(id)
      ? current.filter((v) => v !== id)
      : [...current, id].slice(0, MAX_INGREDIENTS);
    window.history.replaceState(
      null,
      '',
      `?energy=${energy}&ingredientIds=${next.join(',')}`,
    );
  };

  const search = keyword.trim();
  const groups: [string, Ingredient[]][] = search
    ? [['검색 결과', ingredients.filter((i) => i.name.includes(search))]]
    : [
        [
          STAPLE_GROUP,
          STAPLES.flatMap(
            (name) => ingredients.find((i) => i.name === name) ?? [],
          ),
        ],
        ...Map.groupBy(ingredients, (i) => i.group),
      ];

  return (
    <>
      <input
        type="search"
        value={keyword}
        onChange={(e) => setKeyword(e.target.value)}
        placeholder="재료 이름 검색"
        aria-label="재료 이름 검색"
        className="mt-6 w-full border-b-2 border-ink bg-transparent py-3 text-lg placeholder:text-muted"
      />

      {groups.map(([group, items]) => (
        <section
          key={group}
          className="border-b border-line py-5 sm:grid sm:grid-cols-4 sm:gap-4"
        >
          <h2 className="font-display text-lg">{group}</h2>
          {items.length === 0 ? (
            <p className="mt-3 text-muted sm:col-span-3 sm:mt-0">
              찾는 재료가 없어요.
            </p>
          ) : (
            <ul className="mt-3 flex flex-wrap gap-2 sm:col-span-3 sm:mt-0">
              {items.map(({ id, name }) => (
                <li key={id}>
                  <button
                    type="button"
                    aria-pressed={selected.includes(id)}
                    disabled={full && !selected.includes(id)}
                    onClick={() => toggle(id)}
                    className="min-h-11 scroll-mb-48 border border-line bg-surface px-4 hover:border-ink disabled:opacity-40 aria-pressed:border-ink aria-pressed:bg-ink aria-pressed:text-canvas"
                  >
                    {name}
                  </button>
                </li>
              ))}
            </ul>
          )}
        </section>
      ))}

      <div className="sticky bottom-0 mt-8 border-t-2 border-ink bg-canvas py-3">
        {selected.length > 0 && (
          <ul className="mb-3 flex gap-4 overflow-x-auto">
            {selected.map((id) => (
              <li key={id} className="shrink-0">
                <button
                  type="button"
                  onClick={() => toggle(id)}
                  aria-label={`${known.get(id)!.name} 빼기`}
                  className="min-h-11 whitespace-nowrap"
                >
                  {known.get(id)!.name} <span aria-hidden="true">×</span>
                </button>
              </li>
            ))}
          </ul>
        )}
        {full && (
          <p className="mb-2 text-sm text-muted">
            재료는 {MAX_INGREDIENTS}개까지 고를 수 있어요.
          </p>
        )}
        {ready ? (
          <Link
            href={`/recipes?${query}`}
            className="block bg-accent py-4 text-center font-semibold text-surface"
          >
            레시피 보기 ({selected.length}개 선택)
          </Link>
        ) : (
          <button
            type="button"
            disabled
            className="block w-full bg-line py-4 font-semibold text-muted"
          >
            {MIN_INGREDIENTS - selected.length}개 더 골라주세요
          </button>
        )}
      </div>
    </>
  );
}
