# Implementation Guide - Next Steps

## IMMEDIATE TASK: Setup Database & Start Backend

### Phase 1: PostgreSQL Setup (30 minutes)

#### On Windows:
1. Download PostgreSQL 14+ from https://www.postgresql.org/download/windows/
2. Install with default settings (username: postgres)
3. Remember the password you set
4. Open pgAdmin or Command Prompt to verify:
   ```bash
   psql -U postgres -c "SELECT version();"
   ```

#### Create Database:
```bash
# Open Command Prompt or PowerShell
psql -U postgres

# In psql console:
CREATE DATABASE crypto_platform;
\l  # List databases
\q  # Quit
```

---

### Phase 2: Create .env File

Create `f:\Crypto Hut\backend\crypto-platform-backend\.env`:

```env
# Server Configuration
PORT=5000
NODE_ENV=development

# PostgreSQL Database Configuration
DB_HOST=localhost
DB_PORT=5432
DB_USERNAME=postgres
DB_PASSWORD=YOUR_POSTGRES_PASSWORD_HERE
DB_NAME=crypto_platform

# JWT Configuration
JWT_SECRET=my_super_secret_jwt_key_12345_change_in_production
JWT_EXPIRY=24h

# Blockchain Configuration
BLOCKCHAIN_NETWORK=BSC
TATUM_API_KEY=

# Platform Configuration
ESCROW_FEE=0.001
ESCROW_TIMEOUT_MINUTES=20
MARKETPLACE_FEE=0.001
LIQUIDITY_FEE=0.001
WITHDRAW_FEE_USDT=1

# Supported Networks
SUPPORTED_NETWORKS=BSC,POLYGON
```

---

### Phase 3: Start Backend

```bash
cd f:\Crypto Hut\backend\crypto-platform-backend

# Development mode (recommended - auto-reload on changes)
npm run start:dev

# OR Production mode
npm run build
npm run start:prod
```

**Expected Output:**
```
[Nest] ... LOG [NestFactory] Starting Nest application...
[Nest] ... LOG [InstanceLoader] TypeOrmModule dependencies initialized
[Nest] ... LOG [InstanceLoader] AppModule dependencies initialized
[Nest] ... LOG [InstanceLoader] AuthModule dependencies initialized
[Nest] ... LOG [InstanceLoader] BlockchainModule dependencies initialized
[Nest] ... LOG [NestFactory] Nest application successfully started
🚀 Crypto Hut Backend running on http://localhost:5000/api
📚 Health check: http://localhost:5000/api/health
🔗 Blockchain Status: http://localhost:5000/api/blockchain/status
```

---

### Phase 4: Test Endpoints

```bash
# In another terminal/PowerShell

# 1. Health Check
curl http://localhost:5000/api/health

# Should return:
# {"status":"ok","timestamp":"2025-12-04T18:30:00.000Z"}

# 2. Blockchain Status
curl http://localhost:5000/api/blockchain/status

# Should return:
# {"network":"BSC","chainId":56,"nativeToken":"BNB",...}

# 3. Create Wallet (POST)
curl -X POST http://localhost:5000/api/wallet/blockchain/create ^
  -H "Content-Type: application/json"

# 4. List Blockchain APIs (diagnostic)
curl http://localhost:5000/api/admin/routes
```

---

## NEXT IMPLEMENTATION PRIORITY

### Step 1: JWT Authentication Guard (45 minutes)

**Create:** `src/guards/jwt.guard.ts`

```typescript
import { Injectable, CanActivate, ExecutionContext, UnauthorizedException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { Request } from 'express';

@Injectable()
export class JwtAuthGuard implements CanActivate {
  constructor(private jwtService: JwtService) {}

  canActivate(context: ExecutionContext): boolean {
    const request = context.switchToHttp().getRequest<Request>();
    const token = this.extractTokenFromHeader(request);

    if (!token) {
      throw new UnauthorizedException('Token not found');
    }

    try {
      const payload = this.jwtService.verify(token);
      request['user'] = payload;
      return true;
    } catch (error) {
      throw new UnauthorizedException('Invalid token');
    }
  }

  private extractTokenFromHeader(request: Request): string | undefined {
    const [type, token] = request.headers.authorization?.split(' ') ?? [];
    return type === 'Bearer' ? token : undefined;
  }
}
```

**Create:** `src/strategies/jwt.strategy.ts`

```typescript
import { Injectable } from '@nestjs/common';
import { PassportStrategy } from '@nestjs/passport';
import { ExtractJwt, Strategy } from 'passport-jwt';
import { ENV } from '../config/env';

@Injectable()
export class JwtStrategy extends PassportStrategy(Strategy) {
  constructor() {
    super({
      jwtFromRequest: ExtractJwt.fromAuthHeaderAsBearerToken(),
      ignoreExpiration: false,
      secretOrKey: ENV.JWT_SECRET,
    });
  }

  async validate(payload: any) {
    return { userId: payload.sub, email: payload.email };
  }
}
```

**Update:** `src/modules/auth/auth.service.ts`

```typescript
import { Injectable } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import * as bcryptjs from 'bcryptjs';
import { Repository } from 'typeorm';
import { InjectRepository } from '@nestjs/typeorm';
import { User } from '../../models/User';
import { Merchant } from '../../models/Merchant';

@Injectable()
export class AuthService {
  constructor(
    private jwtService: JwtService,
    @InjectRepository(User)
    private userRepository: Repository<User>,
    @InjectRepository(Merchant)
    private merchantRepository: Repository<Merchant>,
  ) {}

  async registerUser(email: string, password: string, fullName: string) {
    const hashedPassword = await bcryptjs.hash(password, 10);
    const user = this.userRepository.create({
      email,
      password: hashedPassword,
      fullName,
    });
    await this.userRepository.save(user);
    return { success: true, userId: user.id };
  }

  async loginUser(email: string, password: string) {
    const user = await this.userRepository.findOne({ where: { email } });
    if (!user) throw new Error('User not found');

    const isMatch = await bcryptjs.compare(password, user.password);
    if (!isMatch) throw new Error('Invalid password');

    const token = this.jwtService.sign({ sub: user.id, email: user.email });
    return { success: true, token, user: { id: user.id, email: user.email } };
  }

  async registerMerchant(email: string, password: string, businessName: string) {
    const hashedPassword = await bcryptjs.hash(password, 10);
    const merchant = this.merchantRepository.create({
      email,
      password: hashedPassword,
      businessName,
    });
    await this.merchantRepository.save(merchant);
    return { success: true, merchantId: merchant.id };
  }

  async loginMerchant(email: string, password: string) {
    const merchant = await this.merchantRepository.findOne({ where: { email } });
    if (!merchant) throw new Error('Merchant not found');

    const isMatch = await bcryptjs.compare(password, merchant.password);
    if (!isMatch) throw new Error('Invalid password');

    const token = this.jwtService.sign({ sub: merchant.id, email: merchant.email });
    return { success: true, token, merchant: { id: merchant.id, email: merchant.email } };
  }
}
```

**Update:** `src/modules/auth/auth.controller.ts`

```typescript
import { Controller, Post, Body } from '@nestjs/common';
import { AuthService } from './auth.service';

@Controller('auth')
export class AuthController {
  constructor(private readonly authService: AuthService) {}

  @Post('user/register')
  async registerUser(
    @Body() body: { email: string; password: string; fullName: string }
  ) {
    try {
      return await this.authService.registerUser(body.email, body.password, body.fullName);
    } catch (error) {
      return { success: false, error: error.message };
    }
  }

  @Post('user/login')
  async loginUser(@Body() body: { email: string; password: string }) {
    try {
      return await this.authService.loginUser(body.email, body.password);
    } catch (error) {
      return { success: false, error: error.message };
    }
  }

  @Post('merchant/register')
  async registerMerchant(
    @Body() body: { email: string; password: string; businessName: string }
  ) {
    try {
      return await this.authService.registerMerchant(
        body.email,
        body.password,
        body.businessName
      );
    } catch (error) {
      return { success: false, error: error.message };
    }
  }

  @Post('merchant/login')
  async loginMerchant(@Body() body: { email: string; password: string }) {
    try {
      return await this.authService.loginMerchant(body.email, body.password);
    } catch (error) {
      return { success: false, error: error.message };
    }
  }
}
```

---

### Step 2: Update Auth Module to Include JWT

**Update:** `src/modules/auth/auth.module.ts`

```typescript
import { Module } from '@nestjs/common';
import { JwtModule } from '@nestjs/jwt';
import { PassportModule } from '@nestjs/passport';
import { TypeOrmModule } from '@nestjs/typeorm';
import { AuthController } from './auth.controller';
import { AuthService } from './auth.service';
import { JwtStrategy } from '../../strategies/jwt.strategy';
import { User } from '../../models/User';
import { Merchant } from '../../models/Merchant';
import { ENV } from '../../config/env';

@Module({
  imports: [
    TypeOrmModule.forFeature([User, Merchant]),
    PassportModule,
    JwtModule.register({
      secret: ENV.JWT_SECRET,
      signOptions: { expiresIn: ENV.JWT_EXPIRY },
    }),
  ],
  controllers: [AuthController],
  providers: [AuthService, JwtStrategy],
  exports: [AuthService, JwtModule],
})
export class AuthModule {}
```

---

### Step 3: Protect Blockchain Routes with JWT

**Update:** `src/modules/blockchain/controllers/wallet.blockchain.controller.ts`

```typescript
import { Controller, Post, Get, Param, Body, Query, UseGuards } from '@nestjs/common';
import { JwtAuthGuard } from '../../../guards/jwt.guard';
import { BlockchainService } from '../blockchain.service';

@Controller('wallet/blockchain')
@UseGuards(JwtAuthGuard)  // ← Add this
export class WalletBlockchainController {
  constructor(private readonly blockchainService: BlockchainService) {}

  @Post('create')
  async createWallet(@Query('network') network: 'BSC' | 'POLYGON' = 'BSC') {
    return this.blockchainService.createWallet(network);
  }
  
  // ... rest of endpoints
}
```

Do the same for:
- `escrow.blockchain.controller.ts`
- `liquidity.blockchain.controller.ts`
- `marketplace.blockchain.controller.ts`

---

### Step 4: Test Authentication Flow

```bash
# 1. Register User
curl -X POST http://localhost:5000/api/auth/user/register ^
  -H "Content-Type: application/json" ^
  -d "{\"email\":\"user@test.com\",\"password\":\"password123\",\"fullName\":\"John Doe\"}"

# Response: {"success":true,"userId":"uuid"}

# 2. Login User
curl -X POST http://localhost:5000/api/auth/user/login ^
  -H "Content-Type: application/json" ^
  -d "{\"email\":\"user@test.com\",\"password\":\"password123\"}"

# Response: {"success":true,"token":"jwt_token_here","user":{...}}

# 3. Use token to access protected endpoints
curl -X POST http://localhost:5000/api/wallet/blockchain/create ^
  -H "Authorization: Bearer jwt_token_here" ^
  -H "Content-Type: application/json"
```

---

## TESTING CHECKLIST

- [ ] PostgreSQL running and database created
- [ ] .env file created with correct credentials
- [ ] Backend starts without errors
- [ ] Health endpoint returns 200
- [ ] Blockchain status endpoint returns network info
- [ ] User registration works
- [ ] User login returns JWT token
- [ ] Protected routes reject requests without token
- [ ] Protected routes accept requests with valid token

---

## NEXT MEETING ITEMS

1. Database schema confirmation
2. Tatum.io integration testing
3. Frontend-backend CORS verification
4. Load testing for wallet endpoints
5. Security audit (JWT, passwords, rate limiting)

