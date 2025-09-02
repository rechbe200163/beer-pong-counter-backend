import { ApiProperty } from '@nestjs/swagger';
import { IsNumber, IsOptional, IsString } from 'class-validator';

export class CreateGameDto {
  @ApiProperty({
    type: String,
  })
  @IsString()
  @IsOptional()
  title?: string;

  @ApiProperty({
    default: 10,
    type: Number,
  })
  @IsNumber()
  @IsOptional()
  cupCount: number;
}
