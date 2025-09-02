import { ApiProperty, PartialType } from '@nestjs/swagger';
import { CreateGameDto } from './create-game.dto';
import { IsOptional, IsString } from 'class-validator';

export class UpdateGameDto {
  @ApiProperty({
    type: String,
  })
  @IsString()
  @IsOptional()
  title?: string;
}
