import { Injectable, UnauthorizedException } from '@nestjs/common';
import * as bcrypt from 'bcrypt';
import { JwtService } from '@nestjs/jwt';

@Injectable()
export class AuthService {
  private users = [];
  private merchants = [];

  constructor(private jwtService: JwtService) {}

  // ================= USER =================
  async registerUser(username: string, password: string) {
    const hashedPassword = await bcrypt.hash(password, 10);

    const user = {
      id: Date.now(),
      username,
      password: hashedPassword,
      role: 'user',
    };

    this.users.push(user);

    return { message: 'User registered successfully' };
  }

  async loginUser(username: string, password: string) {
    const user = this.users.find(u => u.username === username);
    if (!user) throw new UnauthorizedException('User not found');

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) throw new UnauthorizedException('Invalid password');

    const payload = { sub: user.id, role: 'user' };

    return {
      access_token: this.jwtService.sign(payload),
      role: 'user',
    };
  }

  // ================= MERCHANT =================
  async registerMerchant(name: string, password: string) {
    const hashedPassword = await bcrypt.hash(password, 10);

    const merchant = {
      id: Date.now(),
      name,
      password: hashedPassword,
      role: 'merchant',
    };

    this.merchants.push(merchant);

    return { message: 'Merchant registered successfully' };
  }

  async loginMerchant(name: string, password: string) {
    const merchant = this.merchants.find(m => m.name === name);
    if (!merchant) throw new UnauthorizedException('Merchant not found');

    const isMatch = await bcrypt.compare(password, merchant.password);
    if (!isMatch) throw new UnauthorizedException('Invalid password');

    const payload = { sub: merchant.id, role: 'merchant' };

    return {
      access_token: this.jwtService.sign(payload),
      role: 'merchant',
    };
  }
}
