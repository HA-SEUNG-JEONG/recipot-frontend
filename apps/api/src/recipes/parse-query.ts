import { BadRequestException } from '@nestjs/common';
import { ENERGIES, type Energy } from './energy-level.js';

export function parseRecommendQuery(energy: unknown, ingredientIds: unknown) {
  if (!ENERGIES.includes(energy as Energy)) {
    throw new BadRequestException('energy must be one of low, mid, high');
  }
  const invalid = new BadRequestException(
    'ingredientIds must be 2 to 20 comma-separated ids',
  );
  if (
    typeof ingredientIds !== 'string' ||
    !/^\d{1,6}(,\d{1,6})*$/.test(ingredientIds)
  ) {
    throw invalid;
  }
  const ids = [...new Set(ingredientIds.split(',').map(Number))];
  if (ids.length < 2 || ids.length > 20) throw invalid;
  return { energy: energy as Energy, ingredientIds: ids };
}
