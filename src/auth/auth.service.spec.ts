import { AuthService } from './auth.service';

describe('AuthService', () => {
  let service: AuthService;

  beforeEach(() => {
    service = new AuthService();
  });

  it('should generate a unique token for an email', () => {
    const email = 'test@tictactrip.fr';
    const token1 = service.generateToken(email);
    const token2 = service.generateToken(email);

    expect(token1).toBeDefined();
    expect(token1.length).toBeGreaterThan(20);
    expect(token1).not.toBe(token2);
  });
});
