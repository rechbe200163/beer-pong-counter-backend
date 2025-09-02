import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { PrismaModule } from 'nestjs-prisma';
import { GameModule } from './game/game.module';
import { CupsModule } from './cups/cups.module';
import { ShotsModule } from './shots/shots.module';

@Module({
  imports: [
    PrismaModule.forRoot({
      isGlobal: true,
    }),
    GameModule,
    CupsModule,
    ShotsModule,
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
