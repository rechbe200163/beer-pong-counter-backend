import { ApiProperty } from '@nestjs/swagger';
import { IsBoolean, IsOptional } from 'class-validator';

export class UpdateCupDto {
  @ApiProperty()
  @IsBoolean()
  @IsOptional()
  isHit: boolean;
}
