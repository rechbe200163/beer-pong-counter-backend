import { Module } from '@nestjs/common';
import { GameService } from './game.service';
import { GameController } from './game.controller';
import { PrismaModule } from 'nestjs-prisma';
import { GameRepository } from './game.repository';
import { CupsModule } from 'src/cups/cups.module';

@Module({
  imports: [CupsModule],
  controllers: [GameController],
  providers: [GameService, GameRepository],
})
export class GameModule {}
