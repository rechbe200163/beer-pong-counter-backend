import { Expose } from 'class-transformer';
import { Shot } from 'src/shots/entities/shot.entity';

export class Cup {
  @Expose()
  id: number;
  @Expose()
  row: number;
  @Expose()
  col: number;
  @Expose()
  isHit: boolean;
  @Expose()
  gameId: number;
  @Expose()
  shots: Shot[];
}
