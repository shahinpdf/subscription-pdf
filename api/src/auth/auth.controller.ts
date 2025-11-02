import { Body, Controller, Post, Res } from '@nestjs/common';
import { Response } from 'express';
import { AuthService } from './auth.service';

@Controller('auth')
export class AuthController {
  constructor(private service: AuthService) {}

  @Post('register')
  async register(@Body() dto: any, @Res({ passthrough: true }) res: Response) {
    const { token } = await this.service.register(dto);
    res.cookie('token', token, { httpOnly: true, sameSite: 'lax' });
    return { ok: true };
  }

  @Post('login')
  async login(@Body() dto: any, @Res({ passthrough: true }) res: Response) {
    const { token } = await this.service.login(dto);
    res.cookie('token', token, { httpOnly: true, sameSite: 'lax' });
    return { ok: true };
  }

  @Post('verify-device')
  async verify(@Body() body: { userId: string; deviceId: string; code: string }) {
    return this.service.verifyDevice(body.userId, body.deviceId, body.code);
  }
}
