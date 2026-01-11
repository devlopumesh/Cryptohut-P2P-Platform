import { Injectable } from '@nestjs/common';
import { ENV } from './config/env';

@Injectable()
export class AppService {
  getBlockchainStatus() {
    const networkConfig = {
      BSC: {
        name: 'Binance Smart Chain',
        chainId: 56,
        rpcUrl: 'https://bsc-dataseed1.binance.org:8545',
        explorer: 'https://bscscan.com',
        nativeToken: 'BNB',
      },
      POLYGON: {
        name: 'Polygon PoS',
        chainId: 137,
        rpcUrl: 'https://polygon-rpc.com',
        explorer: 'https://polygonscan.com',
        nativeToken: 'MATIC',
      },
    };

    return {
      network: ENV.BLOCKCHAIN_NETWORK || 'BSC',
      ...(networkConfig[ENV.BLOCKCHAIN_NETWORK] || networkConfig['BSC']),
      status: 'active',
    };
  }
}
