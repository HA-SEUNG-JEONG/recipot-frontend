import { config } from 'dotenv';
import { defineConfig } from 'prisma/config';

config({ path: new URL('../../.env', import.meta.url), quiet: true });

export default defineConfig({
  schema: 'prisma/schema.prisma',
  migrations: { path: 'prisma/migrations' },
  // generate 는 DB 없이도 동작해야 하므로 빈 값을 허용
  datasource: { url: process.env.DATABASE_URL ?? '' },
});
