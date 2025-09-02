import { ApiProperty } from '@nestjs/swagger';
import { IsBoolean, IsOptional, IsUUID } from 'class-validator';

export class CreateShotDto {
  @ApiProperty({
    type: Boolean,
    default: false,
  })
  @IsBoolean()
  @IsOptional()
  hit: boolean;

  @ApiProperty({
    type: String,
    default: '01990a55-d633-7902-9fc9-bef6e9a956af',
  })
  @IsUUID()
  @IsOptional()
  cupId: string | null;

  @ApiProperty({
    type: String,
    default: '01990a55-d633-7902-9fc9-bef6e9a956af',
  })
  @IsUUID()
  gameId: string;
}
