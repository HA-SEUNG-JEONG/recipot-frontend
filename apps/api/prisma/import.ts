/** 식약처 COOKRCP01 → DB. sourceSeq 기준이라 다시 실행해도 중복되지 않는다. */
import '../src/env.js';
import { PrismaPg } from '@prisma/adapter-pg';
import { PrismaClient } from '../src/generated/prisma/client.js';
import { fromSource, type SourceRow } from '../src/recipes/from-source.js';
import { INGREDIENTS } from '../src/recipes/ingredients.js';
import { parseParts } from '../src/recipes/parse-parts.js';

const PAGE = 100;

async function fetchRows(key: string): Promise<SourceRow[]> {
  // 'sample' 키는 1~5건만 조회된다
  const page = key === 'sample' ? 5 : PAGE;
  const rows: SourceRow[] = [];
  let total = page;
  for (let start = 1; start <= total; start += page) {
    const res = await fetch(
      `http://openapi.foodsafetykorea.go.kr/api/${key}/COOKRCP01/json/${start}/${start + page - 1}`,
      { signal: AbortSignal.timeout(30_000) },
    );
    const body = await res.text();
    // 인증키가 틀리면 JSON 이 아닌 응답이 온다. 키가 로그에 남지 않게 주소는 출력하지 않는다.
    if (!res.ok || !body.startsWith('{')) {
      throw new Error(
        `API 응답 오류 (HTTP ${res.status}). 인증키를 확인하세요.`,
      );
    }
    const data = JSON.parse(body).COOKRCP01;
    if (data?.RESULT?.CODE !== 'INFO-000') {
      throw new Error(`API 오류: ${data?.RESULT?.MSG ?? body.slice(0, 200)}`);
    }
    rows.push(...data.row);
    total = key === 'sample' ? page : Number(data.total_count);
  }
  return rows;
}

const key = process.env.FOODSAFETY_API_KEY;
if (!key)
  throw new Error('FOODSAFETY_API_KEY 가 없습니다. .env 를 확인하세요.');

const rows = await fetchRows(key);
const prisma = new PrismaClient({
  adapter: new PrismaPg({ connectionString: process.env.DATABASE_URL }),
});

const ingredientIds = new Map<string, number>();
for (const { name, group, aliases } of INGREDIENTS) {
  const { id } = await prisma.ingredient.upsert({
    where: { name },
    create: { name, group, aliases },
    update: { group, aliases },
  });
  ingredientIds.set(name, id);
}

let empty = 0;
const stepCounts = new Map<number, number>();
for (const row of rows) {
  const { steps, ...recipe } = fromSource(row);
  const found = parseParts(recipe.partsText, INGREDIENTS);
  if (found.length === 0) empty++;
  stepCounts.set(recipe.stepCount, (stepCounts.get(recipe.stepCount) ?? 0) + 1);

  const links = found.map((name) => ({
    ingredientId: ingredientIds.get(name)!,
  }));
  await prisma.recipe.upsert({
    where: { sourceSeq: recipe.sourceSeq },
    create: {
      ...recipe,
      steps: { create: steps },
      ingredients: { create: links },
    },
    update: {
      ...recipe,
      steps: { deleteMany: {}, create: steps },
      ingredients: { deleteMany: {}, create: links },
    },
  });
}

console.log(
  `가져온 건수: ${rows.length}, DB 건수: ${await prisma.recipe.count()}`,
);
console.log(
  `재료를 하나도 못 잡은 요리: ${empty} (${((empty / rows.length) * 100).toFixed(1)}%)`,
);
console.log('단계 수 분포 (단계 수: 요리 수)');
for (const [steps, count] of [...stepCounts].sort((a, b) => a[0] - b[0])) {
  console.log(`  ${steps}: ${count}`);
}
await prisma.$disconnect();
