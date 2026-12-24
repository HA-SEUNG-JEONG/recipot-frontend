# energy-recipe (임시 이름)

기분 선택 → 재료 2개 이상 선택 → 추천 목록 → 상세. 레시피 출처: 식품의약품안전처 `COOKRCP01`.

## 로컬 실행

```bash
cp .env.example .env              # 비밀번호와 FOODSAFETY_API_KEY 입력
docker compose up -d
pnpm install
pnpm --filter api db:deploy
pnpm --filter api typecheck       # Prisma Client 생성 포함
pnpm --filter api db:import
pnpm dev                          # web :3000, api :4000
```

`FOODSAFETY_API_KEY=sample` 로 두면 5건만 가져온다.

## 검사

`pnpm typecheck && pnpm lint && pnpm test && pnpm format:check`

## 배포

서버(Lightsail, 80·443 포트 열기, 도메인 A 레코드 연결 후):

```bash
cp .env.example .env              # POSTGRES_PASSWORD, CORS_ORIGIN, API_DOMAIN, FOODSAFETY_API_KEY
docker compose --profile prod up -d --build
docker compose --profile prod run --rm api pnpm db:import
curl https://$API_DOMAIN/health
```

웹(Vercel): Root Directory `apps/web`, 환경 변수 `API_URL`, `SITE_URL`.

## 남은 결정

- 난이도는 재료 개수(양념 포함)로 나눈다: 8개 이하 low, 9~11개 mid, 12개 이상 high (`energy-level.ts`). 단계 수는 90.7%가 6단계라 쓰지 않는다.
- 재료를 하나도 못 잡은 요리는 1,156건 중 30건(2.6%). 필요하면 `ingredients.ts` 사전을 보강한다.
