import { Controller, Get } from '@nestjs/common';
import { ENGINE_VERSION } from '@monarflow/budget-engine';
import { healthResponseSchema, type HealthResponse } from '@monarflow/schemas';

export const API_VERSION = '0.1.0';

@Controller('health')
export class HealthController {
  /** Liveness check used by uptime monitors and the app's "server reachable" probe. */
  @Get()
  get(): HealthResponse {
    return healthResponseSchema.parse({
      status: 'ok',
      service: 'monarflow-api',
      version: API_VERSION,
      engineVersion: ENGINE_VERSION,
      time: new Date().toISOString(),
    });
  }
}
