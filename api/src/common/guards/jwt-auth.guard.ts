import {
  CanActivate,
  ExecutionContext,
  Injectable,
  UnauthorizedException,
} from '@nestjs/common';
import { verifyJwt } from '../../utils/jwt';
import { redis } from '../../utils/redis';

@Injectable()
export class JwtAuthGuard implements CanActivate {
  async canActivate(context: ExecutionContext): Promise<boolean> {
    const req = context.switchToHttp().getRequest();
    const token =
      req.cookies?.token || req.headers.authorization?.split(' ')[1];

    if (!token) throw new UnauthorizedException('No token provided');

    try {
      const payload: any = verifyJwt(token);
      const activeSession = await redis.get(`session:${payload.sub}`);
      if (activeSession && activeSession !== payload.sid) {
        throw new UnauthorizedException('Session replaced');
      }
      req.user = payload;
      return true;
    } catch {
      throw new UnauthorizedException('Invalid token');
    }
  }
}
