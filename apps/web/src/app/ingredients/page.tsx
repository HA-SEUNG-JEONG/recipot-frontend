import type { Metadata } from 'next';
import { redirect } from 'next/navigation';
import { getIngredients, isEnergy } from '@/lib/api';
import { IngredientPicker } from './ingredient-picker';

export const metadata: Metadata = { title: '재료 선택' };

export default async function IngredientsPage({
  searchParams,
}: PageProps<'/ingredients'>) {
  const { energy } = await searchParams;
  if (!isEnergy(energy)) redirect('/');

  return (
    <>
      <h1 className="mt-8 font-display text-3xl sm:text-4xl">
        어떤 재료가 있어요?
      </h1>
      <p className="mt-2 text-muted">2개 이상 골라주세요.</p>
      <IngredientPicker energy={energy} ingredients={await getIngredients()} />
    </>
  );
}
