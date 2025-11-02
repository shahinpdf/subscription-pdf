import { Injectable, BadRequestException, UnauthorizedException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { User } from './entities/user.entity';
import { hash, compare } from '../utils/bcrypt';
import { signJwt } from '../utils/jwt';
import { redis } from '../utils/redis';
import * as nodemailer from 'nodemailer';

@Injectable()
export class AuthService {
  private transporter = nodemailer.createTransport({
    host: process.env.SMTP_HOST,
    port: Number(process.env.SMTP_PORT || 587),
    secure: false,
    auth: { user: process.env.SMTP_USER, pass: process.env.SMTP_PASS },
  });

  constructor(@InjectRepository(User) private users: Repository<User>) {}

  async register({ name, email, password, deviceId }: any) {
    const exists = await this.users.findOne({ where: { email } });
    if (exists) throw new BadRequestException('ایمیل قبلاً ثبت شده است');

    const user = await this.users.save({
      name,
      email,
      password: await hash(password),
      trustedDevices: deviceId ? [deviceId] : [],
    });

    return this.issue(user, deviceId);
  }

  async login({ email, password, deviceId }: any) {
    const user = await this.users.findOne({ where: { email } });
    if (!user) throw new UnauthorizedException('کاربر یافت نشد');

    const ok = await compare(password, user.password);
    if (!ok) throw new UnauthorizedException('رمز اشتباه است');

    // مدیریت دو دستگاه قابل اعتماد
    if (deviceId) {
      const list = (user.trustedDevices || []).filter(Boolean);
      if (!list.includes(deviceId)) {
        if (list.length >= 2) {
          const token = Math.random().toString(36).slice(2, 8).toUpperCase();
          await redis.set(`device:verify:${user.id}:${deviceId}`, token, 'EX', 10 * 60);
          await this.transporter.sendMail({
            from: process.env.SMTP_FROM,
            to: user.email,
            subject: 'تأیید دستگاه جدید',
            text: `کد تأیید دستگاه: ${token}`,
          });
          throw new UnauthorizedException('برای ورود با دستگاه جدید کد ایمیل لازم است');
        } else {
          user.trustedDevices = [...list, deviceId];
          await this.users.save(user);
        }
      }
    }

    return this.issue(user, deviceId);
  }

  async verifyDevice(userId: string, deviceId: string, code: string) {
    const saved = await redis.get(`device:verify:${userId}:${deviceId}`);
    if (saved !== code) throw new UnauthorizedException('کد نامعتبر است');
    const user = await this.users.findOneByOrFail({ id: userId });
    user.trustedDevices = [...(user.trustedDevices || []), deviceId];
    await this.users.save(user);
    await redis.del(`device:verify:${userId}:${deviceId}`);
    return { ok: true };
  }

  private async issue(user: User, deviceId?: string) {
    const sid = Math.random().toString(36).slice(2);
    user.currentSessionId = sid;
    await this.users.save(user);
    await redis.set(`session:${user.id}`, sid, 'EX', 60 * 60 * 24 * 7);
    const token = signJwt({ sub: user.id, email: user.email, name: user.name, sid, deviceId });
    return { token };
  }
}
