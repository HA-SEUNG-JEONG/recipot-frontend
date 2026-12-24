import { Module } from '@nestjs/common';
import { APP_GUARD } from '@nestjs/core';
import { ThrottlerGuard, ThrottlerModule } from '@nestjs/throttler';
import { HealthController } from './health.controller.js';
import { PrismaService } from './prisma.service.js';
import { RecipesController } from './recipes/recipes.controller.js';
import { RecipesService } from './recipes/recipes.service.js';

@Module({
  imports: [
    // 웹 서버(Vercel)가 대신 호출해 요청이 적은 수의 IP 에 몰리므로 넉넉하게 둔다
    ThrottlerModule.forRoot({ throttlers: [{ ttl: 60_000, limit: 300 }] }),
  ],
  controllers: [HealthController, RecipesController],
  providers: [
    PrismaService,
    RecipesService,
    { provide: APP_GUARD, useClass: ThrottlerGuard },
  ],
})
export class AppModule {}
