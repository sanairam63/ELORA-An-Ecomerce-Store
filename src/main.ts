import 'dotenv/config';
import { NestFactory } from '@nestjs/core';
import { NestExpressApplication } from '@nestjs/platform-express';
import { join } from 'path';
import { ValidationPipe } from '@nestjs/common';
import { AppModule } from './app.module';
import { QueryFailedFilter } from './common/filters/query-failed.filter';

async function bootstrap() {
  const app = await NestFactory.create<NestExpressApplication>(AppModule);
  app.setGlobalPrefix('v1'); // API lives under /v1
  app.useStaticAssets(join(__dirname, '..', 'public')); // the store (HTML/CSS) is served from /public at /
  app.enableCors({ origin: process.env.CLIENT_URL || '*' });
  app.useGlobalPipes(new ValidationPipe({ whitelist: true, transform: true, transformOptions: { enableImplicitConversion: true } }));
  app.useGlobalFilters(new QueryFailedFilter());
  const port = process.env.PORT || 5000;
  await app.listen(port);
  console.log(`ELORA API running on http://localhost:${port}/v1`);
}
bootstrap();
