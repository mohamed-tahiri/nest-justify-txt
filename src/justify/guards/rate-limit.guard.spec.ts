import { RateLimitGuard } from './rate-limit.guard';
import { ExecutionContext } from '@nestjs/common';
import { Request } from 'express';

describe('RateLimitGuard', () => {
  let guard: RateLimitGuard;

  beforeEach(() => {
    guard = new RateLimitGuard();
  });

  // Création d'un mock typé
  const createMockContext = (
    authHeader: string | undefined,
    body: string,
  ): ExecutionContext => {
    return {
      switchToHttp: () => ({
        getRequest: () =>
          ({
            headers: { authorization: authHeader },
            body: body,
          }) as unknown as Request,
      }),
    } as unknown as ExecutionContext;
  };

  it('devrait autoriser si le quota est respecté', () => {
    const context = createMockContext('Bearer valid-token', 'Ceci est un test');
    expect(guard.canActivate(context)).toBe(true);
  });

  it('devrait lever une erreur 401 si le token est manquant', () => {
    const context = createMockContext(undefined, 'test');

    expect(() => guard.canActivate(context)).toThrow(
      expect.objectContaining({ status: 401 }) as unknown as Error,
    );
  });

  it('devrait bloquer avec une erreur 402 si plus de 80 000 mots', () => {
    const context = createMockContext(
      'Bearer token-limit',
      'word '.repeat(80001),
    );
    expect(() => guard.canActivate(context)).toThrow(
      expect.objectContaining({ status: 402 }) as unknown as Error,
    );
  });
});
