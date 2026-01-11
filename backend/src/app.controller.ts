import { Controller, Get } from '@nestjs/common';
import { AppService } from './app.service';
import { ENV } from './config/env';

@Controller()
export class AppController {
  constructor(private readonly appService: AppService) {}

  @Get('health')
  getHealth() {
    return {
      status: 'OK',
      message: 'Backend server is running',
      blockchain: ENV.BLOCKCHAIN_NETWORK || 'BSC',
      database: 'PostgreSQL',
      timestamp: new Date(),
    };
  }

  @Get('blockchain/status')
  getBlockchainStatus() {
    return this.appService.getBlockchainStatus();
  }
}
