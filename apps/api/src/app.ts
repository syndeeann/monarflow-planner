import 'reflect-metadata';
import { NestFactory } from '@nestjs/core';
import type { INestApplication } from '@nestjs/common';

import { AppModule } from './app.module.js';

/** Builds the Nest app with the settings every environment shares (used by main and tests). */
export async function createApp(): Promise<INestApplication> {
  // Request bodies may hold amounts and names, so Nest's default request logging stays off.
  const app = await NestFactory.create(AppModule, { logger: ['error', 'warn', 'log'] });
  app.setGlobalPrefix('v1');
  app.enableShutdownHooks();
  return app;
}
