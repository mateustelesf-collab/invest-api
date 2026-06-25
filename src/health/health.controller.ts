import { Controller, Get } from '@nestjs/common';
import { ApiOperation, ApiTags } from '@nestjs/swagger';

@ApiTags('Health')
@Controller('health')
export class HealthController {
  @Get()
  @ApiOperation({ summary: 'Healthcheck da API' })
  getHealth() {
    return {
      status: 'ok',
      service: 'invest-api',
      timestamp: new Date().toISOString(),
    };
  }
}
