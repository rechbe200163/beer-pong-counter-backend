import { Expose } from 'class-transformer';
import { Cup } from 'src/cups/entities/cup.entity';

export class Shot {
  @Expose()
  shotId: string;
  @Expose()
  hit: boolean;
  @Expose()
  createdAt: Date;
  @Expose()
  cup: Cup;
}
