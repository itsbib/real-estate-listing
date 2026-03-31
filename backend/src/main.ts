import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import * as dotenv from 'dotenv';

dotenv.config();

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
<<<<<<< Updated upstream
  await app.listen(3000);
=======
  app.enableCors();
  await app.listen(8000);
>>>>>>> Stashed changes
}
bootstrap();
