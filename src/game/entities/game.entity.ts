import { ApiProduces, ApiProperty } from '@nestjs/swagger';
import { Exclude, Expose } from 'class-transformer';
import { Cup } from 'src/cups/entities/cup.entity';

export class GameEntity {
  @Expose()
  gameId: string;

  @Expose()
  createdAt: Date;

  @Expose()
  title: string;

  @Expose()
  cups: Cup[];
}
