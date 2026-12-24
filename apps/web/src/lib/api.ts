import { notFound } from 'next/navigation';

const API_URL = process.env.API_URL ?? 'http://localhost:4000';

export type Energy = 'low' | 'mid' | 'high';

export const ENERGY_OPTIONS: Record<Energy, { title: string; hint: string }> = {
  low: { title: '지쳤어요', hint: '손이 덜 가는 요리부터' },
  mid: { title: '보통이에요', hint: '적당히 만드는 요리부터' },
  high: { title: '의욕 충만', hint: '과정이 있는 요리부터' },
};

export const isEnergy = (value: unknown): value is Energy =>
  typeof value === 'string' && Object.hasOwn(ENERGY_OPTIONS, value);

export interface Ingredient {
  id: number;
  name: string;
  group: string;
}

export interface RecipeCard {
  id: number;
  name: string;
  category: string;
  imageUrl: string | null;
  partCount: number;
  matched: string[];
}

export interface RecipeDetail {
  id: number;
  name: string;
  category: string;
  partsText: string;
  imageUrl: string | null;
  tip: string | null;
  kcal: number | null;
  carbs: number | null;
  protein: number | null;
  fat: number | null;
  sodium: number | null;
  steps: { order: number; text: string; imageUrl: string | null }[];
}

async function get<T>(path: string, revalidate: number): Promise<T> {
  const res = await fetch(`${API_URL}${path}`, {
    next: { revalidate },
    signal: AbortSignal.timeout(10_000),
  });
  if (res.status === 404) notFound();
  if (!res.ok) throw new Error(`API ${res.status}: ${path}`);
  return res.json() as Promise<T>;
}

export const getIngredients = () => get<Ingredient[]>('/ingredients', 3600);

export const getRecommendations = (energy: Energy, ids: number[]) =>
  get<RecipeCard[]>(
    `/recipes/recommend?energy=${energy}&ingredientIds=${ids.join(',')}`,
    3600,
  );

export const getRecipe = (id: number) =>
  get<RecipeDetail>(`/recipes/${id}`, 3600);
