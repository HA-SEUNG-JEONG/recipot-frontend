import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { Photo } from '@/components/photo';
import { getRecipe } from '@/lib/api';
import { splitParts } from '@/lib/parts';

async function load(params: PageProps<'/recipes/[id]'>['params']) {
  const { id } = await params;
  if (!/^\d{1,9}$/.test(id)) notFound();
  return getRecipe(Number(id));
}

export async function generateMetadata({
  params,
}: PageProps<'/recipes/[id]'>): Promise<Metadata> {
  const recipe = await load(params);
  return {
    title: recipe.name,
    openGraph: {
      title: recipe.name,
      images: recipe.imageUrl ? [recipe.imageUrl] : undefined,
    },
  };
}

export default async function RecipePage({
  params,
}: PageProps<'/recipes/[id]'>) {
  const recipe = await load(params);
  const nutrition = [
    ['열량', recipe.kcal, 'kcal'],
    ['탄수화물', recipe.carbs, 'g'],
    ['단백질', recipe.protein, 'g'],
    ['지방', recipe.fat, 'g'],
    ['나트륨', recipe.sodium, 'mg'],
  ].filter(([, value]) => value !== null);

  return (
    <article>
      <p className="mt-8 text-sm font-semibold text-accent">
        {recipe.category}
      </p>
      <h1 className="mt-1 font-display text-4xl leading-tight sm:text-5xl">
        {recipe.name}
      </h1>
      {recipe.imageUrl && (
        <Photo
          src={recipe.imageUrl}
          alt={recipe.name}
          sizes="(min-width: 896px) 856px, 100vw"
          preload
          className="mt-6 aspect-4/3 sm:aspect-video"
        />
      )}

      <div className="mt-10 grid gap-10 sm:grid-cols-3">
        <section>
          <h2 className="border-b-2 border-ink pb-2 font-display text-xl">
            재료
          </h2>
          <ul>
            {splitParts(recipe.partsText).map((part, index) => (
              <li key={index} className="border-b border-line py-2">
                {part}
              </li>
            ))}
          </ul>
          {nutrition.length > 0 && (
            <dl className="mt-8 text-sm">
              {nutrition.map(([label, value, unit]) => (
                <div
                  key={label}
                  className="flex justify-between border-b border-line py-1"
                >
                  <dt className="text-muted">{label}</dt>
                  <dd className="tabular-nums">
                    {value}
                    {unit}
                  </dd>
                </div>
              ))}
            </dl>
          )}
        </section>

        <section className="sm:col-span-2">
          <h2 className="border-b-2 border-ink pb-2 font-display text-xl">
            만드는 법
          </h2>
          <ol>
            {recipe.steps.map((step) => (
              <li
                key={step.order}
                className="flex gap-4 border-b border-line py-5"
              >
                <span className="font-display text-3xl leading-none text-accent">
                  {step.order}
                </span>
                <div className="min-w-0 flex-1">
                  <p className="leading-relaxed">{step.text}</p>
                  {step.imageUrl && (
                    <Photo
                      src={step.imageUrl}
                      sizes="(min-width: 640px) 320px, 100vw"
                      className="mt-3 aspect-4/3 w-full max-w-xs"
                    />
                  )}
                </div>
              </li>
            ))}
          </ol>
          {recipe.tip && (
            <p className="mt-8 whitespace-pre-line font-display text-lg leading-relaxed">
              {recipe.tip}
            </p>
          )}
        </section>
      </div>
    </article>
  );
}
