import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { PrismaModule } from './prisma/prisma.module';
import { AuthModule } from './auth/auth.module';
import { BrainModule } from './brain/brain.module';
import { RadarModule } from './radar/radar.module';
import { VaultModule } from './vault/vault.module';
import { ChatModule } from './chat/chat.module';
import { SparkModule } from './spark/spark.module';
import { AdminModule } from './admin/admin.module';
import { BrainstormModule } from './brainstorm/brainstorm.module';
import { TeamModule } from './team/team.module';
import { AiModule } from './ai/ai.module';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
      envFilePath: '.env',
    }),
    PrismaModule,
    AuthModule,
    BrainModule,
    RadarModule,
    VaultModule,
    ChatModule,
    SparkModule,
    AdminModule,
    BrainstormModule,
    TeamModule,
    AiModule,
  ],
})
export class AppModule {}
