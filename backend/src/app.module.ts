import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { ListingsModule } from './listings/listings.module';
import { PrismaService } from './prisma/prisma.service';

@Module({
  imports: [ListingsModule],
  controllers: [AppController],
  providers: [AppService, PrismaService],
})
export class AppModule {}
