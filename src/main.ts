import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import * as bodyParser from 'body-parser';
import { setupSwagger } from './config/swagger.config';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  // Middlewares
  app.use(
    bodyParser.text({
      type: 'text/plain',
      limit: '2mb', // Augmente la limite pour les gros textes
    }),
  );

  // On garde le JSON pour les autres routes (comme /api/token)
  app.use(bodyParser.json());

  // Swagger
  setupSwagger(app);

  await app.listen(3000);
  console.log(`🚀 Application is running on: http://localhost:3000/api/docs`);
}
bootstrap().catch((err) => {
  console.error('💥 Error during bootstrap:', err);
  process.exit(1);
});
