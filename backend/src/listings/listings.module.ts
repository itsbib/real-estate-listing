import { Module } from '@nestjs/common';
import { ListingsService } from './listings.service';
import { ListingsController } from './listings.controller';
import { PrismaService } from 'src/prisma/prisma.service';

@Module({
  providers: [ListingsService, PrismaService],
  controllers: [ListingsController],
  exports: [ListingsService],
})
export class ListingsModule {}
