import { Test, TestingModule } from '@nestjs/testing';
import { INestApplication, HttpStatus } from '@nestjs/common';
import request from 'supertest';
import { AppModule } from './../src/app.module';
import * as bodyParser from 'body-parser';
import { Server } from 'http';

interface TokenResponse {
  token: string;
}

describe('App (e2e)', () => {
  let app: INestApplication;

  beforeAll(async () => {
    const moduleFixture: TestingModule = await Test.createTestingModule({
      imports: [AppModule],
    }).compile();

    app = moduleFixture.createNestApplication();

    app.use(bodyParser.json());
    app.use(bodyParser.text({ type: 'text/plain' }));

    await app.init();
  });

  describe('Full Flow', () => {
    let token: string;

    it('/api/token (POST) - Couvre AuthController', async () => {
      const response = await request(app.getHttpServer() as Server)
        .post('/api/token')
        .send({ email: 'test@tictactrip.fr' })
        .expect(HttpStatus.CREATED);

      const body = response.body as TokenResponse;
      token = body.token;
      expect(token).toBeDefined();
    });

    it('/api/justify (POST) - Couvre JustifyController', async () => {
      const response = await request(app.getHttpServer() as Server)
        .post('/api/justify')
        .set('Authorization', `Bearer ${token}`)
        .set('Content-Type', 'text/plain')
        .send(
          'Ceci est un test de texte à justifier. med tahrim, dajhg, asdhgds, sadjgh',
        )
        .expect(HttpStatus.CREATED);

      expect(typeof response.text).toBe('string');
    });

    it('/api/justify (POST) - 401 Unauthorized', () => {
      return request(app.getHttpServer() as Server)
        .post('/api/justify')
        .set('Content-Type', 'text/plain')
        .send('fail')
        .expect(HttpStatus.UNAUTHORIZED);
    });
  });

  afterAll(async () => {
    await app.close();
  });
});
