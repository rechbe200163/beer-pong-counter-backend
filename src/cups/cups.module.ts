import { Module } from '@nestjs/common';
import { CupsService } from './cups.service';
import { CupsController } from './cups.controller';
import { CupsRepository } from './cups.repository';

@Module({
  controllers: [CupsController],
  providers: [CupsService, CupsRepository],
  exports: [CupsService, CupsRepository],
})
export class CupsModule {}
