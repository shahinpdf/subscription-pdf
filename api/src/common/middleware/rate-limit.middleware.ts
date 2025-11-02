import { Injectable, NestMiddleware } from '@nestjs/common';
import { Request, Response, NextFunction } from 'express';

const WINDOW_MS = 10_000; // 10s
const MAX_CALLS = 5;

const lastCalls = new Map<string, { count: number; ts: number }>();

@Injectable()
export class DownloadRateLimit implements NestMiddleware {
  use(req: Request, res: Response, next: NextFunction) {
    const key = req.ip ?? 'unknown';
    const now = Date.now();
    const row = lastCalls.get(key);

    if (!row || now - row.ts > WINDOW_MS) {
      lastCalls.set(key, { count: 1, ts: now });
      return next();
    }

    if (row.count >= MAX_CALLS) {
      return res.status(429).json({ message: 'Too many requests' });
    }

    row.count += 1;
    next();
  }
}
