import type { Metadata } from 'next';
import Image from 'next/image';
import { notFound } from 'next/navigation';
import { getRecipe } from '@/lib/api';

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
      <p className="mt-4 text-sm text-muted">{recipe.category}</p>
      <h1 className="text-2xl font-bold">{recipe.name}</h1>
      {recipe.imageUrl && (
        <div className="relative mt-4 aspect-4/3 overflow-hidden rounded-2xl">
          <Image
            src={recipe.imageUrl}
            alt={recipe.name}
            fill
            sizes="(min-width: 768px) 768px, 100vw"
            className="object-cover"
            preload
          />
        </div>
      )}

      <h2 className="mt-8 text-lg font-bold">재료</h2>
      <p className="mt-2 whitespace-pre-line">{recipe.partsText}</p>

      <h2 className="mt-8 text-lg font-bold">만드는 법</h2>
      <ol className="mt-2 space-y-6">
        {recipe.steps.map((step) => (
          <li key={step.order}>
            <p>
              <span className="mr-2 font-bold text-accent">{step.order}</span>
              {step.text}
            </p>
            {step.imageUrl && (
              <div className="relative mt-2 aspect-4/3 w-full max-w-sm overflow-hidden rounded-xl">
                <Image
                  src={step.imageUrl}
                  alt=""
                  fill
                  sizes="(min-width: 640px) 384px, 100vw"
                  className="object-cover"
                />
              </div>
            )}
          </li>
        ))}
      </ol>

      {recipe.tip && (
        <p className="mt-8 rounded-xl bg-accent-soft p-4">{recipe.tip}</p>
      )}
      {nutrition.length > 0 && (
        <dl className="mt-6 flex flex-wrap gap-4 text-sm">
          {nutrition.map(([label, value, unit]) => (
            <div key={label} className="flex gap-1">
              <dt className="text-muted">{label}</dt>
              <dd>
                {value}
                {unit}
              </dd>
            </div>
          ))}
        </dl>
      )}
      <p className="mt-6 text-sm text-muted">출처: 식품의약품안전처</p>
    </article>
  );
}
