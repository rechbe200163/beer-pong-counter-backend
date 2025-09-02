import { Module } from '@nestjs/common';
import { ShotsService } from './shots.service';
import { ShotsController } from './shots.controller';
import { ShotsRepository } from './shots.repository';
import { CupsModule } from 'src/cups/cups.module';

@Module({
  imports: [CupsModule],
  controllers: [ShotsController],
  providers: [ShotsService, ShotsRepository],
})
export class ShotsModule {}
