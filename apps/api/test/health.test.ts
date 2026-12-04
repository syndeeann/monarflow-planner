import type { INestApplication } from '@nestjs/common';
import request from 'supertest';
import { afterAll, beforeAll, describe, expect, it } from 'vitest';

import { healthResponseSchema } from '@monarflow/schemas';

import { createApp } from '../src/app.js';

describe('GET /v1/health', () => {
  let app: INestApplication;

  beforeAll(async () => {
    app = await createApp();
    await app.init();
  });

  afterAll(async () => {
    await app.close();
  });

  it('returns ok with the API and engine versions', async () => {
    const response = await request(app.getHttpServer()).get('/v1/health').expect(200);
    const body = healthResponseSchema.parse(response.body);
    expect(body.status).toBe('ok');
    expect(body.engineVersion).toBe('0.1.0');
  });

  it('only serves routes under /v1', async () => {
    await request(app.getHttpServer()).get('/health').expect(404);
  });
});
