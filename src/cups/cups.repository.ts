import { UpdateCupDto } from './dto/update-cup.dto';
import { Inject, Injectable } from '@nestjs/common';
import { generateFormation } from 'lib/utils';
import { PrismaService } from 'nestjs-prisma';

@Injectable()
export class CupsRepository {
  constructor(private readonly prisma: PrismaService) {}

  update(cupId: string, updateCupDto: UpdateCupDto) {
    return this.prisma.cup.update({
      where: { cupId },
      data: updateCupDto,
    });
  }

  findAllGameId(gameId: string) {
    return this.prisma.cup.findMany({
      where: { gameId },
    });
  }

  updateHitCup(cupId: string, hit: boolean) {
    return this.prisma.cup.update({
      where: { cupId },
      data: { isHit: hit },
    });
  }
}
