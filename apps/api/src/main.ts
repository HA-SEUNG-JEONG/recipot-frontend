import './env.js';
import { NestFactory } from '@nestjs/core';
import type { NestExpressApplication } from '@nestjs/platform-express';
import { AppModule } from './app.module.js';

const app = await NestFactory.create<NestExpressApplication>(AppModule);
// 앞단의 Caddy 한 대만 신뢰해야 요청 제한이 실제 접속 IP 기준이 된다
app.set('trust proxy', 1);
app.enableCors({ origin: process.env.CORS_ORIGIN?.split(',') ?? false });
app.enableShutdownHooks();
await app.listen(process.env.PORT ?? 4000);
