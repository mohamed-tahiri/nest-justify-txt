import { Injectable } from '@nestjs/common';
import { createHash, randomBytes } from 'crypto';
@Injectable()
export class AuthService {
  /**
   * Génère un token unique en mélangeant l'email avec du sel aléatoire
   */
  generateToken(email: string): string {
    const salt = randomBytes(16).toString('hex');

    return createHash('sha256').update(`${email}${salt}`).digest('hex');
  }
}
