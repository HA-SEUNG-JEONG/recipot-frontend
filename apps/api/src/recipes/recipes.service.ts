import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma.service.js';
import { type Energy, energyLevel } from './energy-level.js';
import { rank } from './rank.js';

@Injectable()
export class RecipesService {
  constructor(private readonly prisma: PrismaService) {}

  /** 레시피에 실제로 쓰인 재료만 선택지로 보여준다. */
  ingredients() {
    return this.prisma.ingredient.findMany({
      where: { recipes: { some: {} } },
      select: { id: true, name: true, group: true },
      orderBy: { id: 'asc' },
    });
  }

  async recommend(energy: Energy, ingredientIds: number[]) {
    const rows = await this.prisma.recipe.findMany({
      where: {
        ingredients: { some: { ingredientId: { in: ingredientIds } } },
      },
      select: {
        id: true,
        name: true,
        category: true,
        imageUrl: true,
        partCount: true,
        ingredients: {
          select: {
            ingredientId: true,
            ingredient: { select: { name: true } },
          },
        },
      },
    });

    const candidates = rows.map(({ ingredients, ...recipe }) => ({
      ...recipe,
      ingredientIds: ingredients.map((i) => i.ingredientId),
      names: new Map(
        ingredients.map((i) => [i.ingredientId, i.ingredient.name]),
      ),
    }));

    return rank(candidates, ingredientIds, energy).map((r) => ({
      id: r.id,
      name: r.name,
      category: r.category,
      imageUrl: r.imageUrl,
      partCount: r.partCount,
      level: energyLevel(r.partCount),
      matched: r.matchedIds.map((id) => r.names.get(id)!),
    }));
  }

  async detail(id: number) {
    const recipe = await this.prisma.recipe.findUnique({
      where: { id },
      include: {
        steps: {
          orderBy: { order: 'asc' },
          select: { order: true, text: true, imageUrl: true },
        },
      },
    });
    if (!recipe) throw new NotFoundException();
    return recipe;
  }
}
