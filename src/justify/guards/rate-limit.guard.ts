import {
  Injectable,
  CanActivate,
  ExecutionContext,
  HttpException,
  HttpStatus,
} from '@nestjs/common';
import { Request } from 'express';

interface UserStats {
  count: number;
  lastUpdate: string;
}

@Injectable()
export class RateLimitGuard implements CanActivate {
  private readonly dailyUsage = new Map<string, UserStats>();
  private readonly WORD_LIMIT = 80000;

  canActivate(context: ExecutionContext): boolean {
    const request = context
      .switchToHttp()
      .getRequest<Request<any, any, string>>();
    const authHeader = request.headers.authorization;

    if (!authHeader?.startsWith('Bearer ')) {
      throw new HttpException(
        'Token manquant ou invalide',
        HttpStatus.UNAUTHORIZED,
      );
    }

    const token = authHeader.split(' ')[1];
    const text = request.body;

    if (typeof text !== 'string') return true;

    const wordCount = text
      .trim()
      .split(/\s+/)
      .filter((w) => w.length > 0).length;

    const today = new Date().toISOString().split('T')[0];

    const stats = this.dailyUsage.get(token) ?? { count: 0, lastUpdate: today };

    const currentStats: UserStats =
      stats.lastUpdate !== today ? { count: 0, lastUpdate: today } : stats;

    if (currentStats.count + wordCount > this.WORD_LIMIT) {
      throw new HttpException('Payment Required', HttpStatus.PAYMENT_REQUIRED);
    }

    currentStats.count += wordCount;
    this.dailyUsage.set(token, currentStats);

    console.log(currentStats);

    return true;
  }
}
