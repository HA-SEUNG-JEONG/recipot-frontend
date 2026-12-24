import { Controller, Get, Param, ParseIntPipe, Query } from '@nestjs/common';
import { parseRecommendQuery } from './parse-query.js';
import { RecipesService } from './recipes.service.js';

@Controller()
export class RecipesController {
  constructor(private readonly recipes: RecipesService) {}

  @Get('ingredients')
  ingredients() {
    return this.recipes.ingredients();
  }

  @Get('recipes/recommend')
  recommend(
    @Query('energy') energy: unknown,
    @Query('ingredientIds') ids: unknown,
  ) {
    const query = parseRecommendQuery(energy, ids);
    return this.recipes.recommend(query.energy, query.ingredientIds);
  }

  @Get('recipes/:id')
  detail(@Param('id', ParseIntPipe) id: number) {
    return this.recipes.detail(id);
  }
}
