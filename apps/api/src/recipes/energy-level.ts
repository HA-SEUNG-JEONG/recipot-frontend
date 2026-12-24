export const ENERGIES = ['low', 'mid', 'high'] as const;
export type Energy = (typeof ENERGIES)[number];

// 재료 개수 기준. 단계 수는 전체의 90%가 6단계라 쓰지 않는다.
export const MAX_PARTS = { low: 8, mid: 11 };

export function energyLevel(partCount: number): Energy {
  if (partCount <= MAX_PARTS.low) return 'low';
  if (partCount <= MAX_PARTS.mid) return 'mid';
  return 'high';
}
