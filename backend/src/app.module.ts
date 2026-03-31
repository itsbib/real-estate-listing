import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { ListingsModule } from './listings/listings.module';
import { AgentsModule } from './agents/agents.module';
import { PrismaService } from './prisma/prisma.service';

@Module({
  imports: [ListingsModule, AgentsModule],
  controllers: [AppController],
  providers: [AppService, PrismaService],
})
export class AppModule {}
