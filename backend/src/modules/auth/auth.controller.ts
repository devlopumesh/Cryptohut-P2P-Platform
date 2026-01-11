import { Controller, Post, Body } from '@nestjs/common';
import { AuthService } from './auth.service';

@Controller('auth')
export class AuthController {
  constructor(private readonly authService: AuthService) {}

  @Post('user/login')
  loginUser(@Body() body: { username: string; password: string }) {
    return this.authService.loginUser(body.username, body.password);
  }

  @Post('user/register')
  registerUser(@Body() body: { username: string; password: string }) {
    return this.authService.registerUser(body.username, body.password);
  }

  @Post('merchant/login')
  loginMerchant(@Body() body: { name: string; password: string }) {
    return this.authService.loginMerchant(body.name, body.password);
  }

  @Post('merchant/register')
  registerMerchant(@Body() body: { name: string; password: string }) {
    return this.authService.registerMerchant(body.name, body.password);
  }
}
