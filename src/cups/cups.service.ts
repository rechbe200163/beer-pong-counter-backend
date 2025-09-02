import { Injectable } from '@nestjs/common';
import { CreateCupDto } from './dto/create-cup.dto';
import { UpdateCupDto } from './dto/update-cup.dto';
import { CupsRepository } from './cups.repository';
import { generateFormation } from 'lib/utils';
import { PrismaService } from 'nestjs-prisma';
import { Cup } from './entities/cup.entity';

@Injectable()
export class CupsService {
  constructor(
    private readonly cupsRepo: CupsRepository,
    private readonly prisma: PrismaService,
  ) {}

  async init(gameId: string, cupCount: number = 10) {
    const formation = generateFormation(cupCount);
    const cupsData: { row: number; col: number; gameId: string }[] = [];

    formation.forEach((rowSize, index) => {
      const row = formation.length - index; // 4,3,2,1 usw.
      for (let col = 1; col <= rowSize; col++) {
        cupsData.push({ row, col, gameId });
      }
    });

    await this.prisma.cup.createMany({
      data: cupsData,
    });

    const cups = await this.prisma.cup.findMany({
      where: { gameId },
    });

    return cups;
  }

  create(createCupDto: CreateCupDto) {
    return 'This action adds a new cup';
  }

  findAllGameId(gameId: string) {
    return this.cupsRepo.findAllGameId(gameId);
  }

  findOne(id: number) {
    return `This action returns a #${id} cup`;
  }

  update(id: string, updateCupDto: UpdateCupDto) {
    return this.cupsRepo.update(id, updateCupDto);
  }

  updateHitCup(id: string, hit: boolean) {
    return this.cupsRepo.updateHitCup(id, hit);
  }
}
