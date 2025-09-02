import { BadRequestException, Injectable } from '@nestjs/common';
import { PrismaService } from 'nestjs-prisma';
import { CreateShotDto } from './dto/create-shot.dto';
import { UpdateShotDto } from './dto/update-shot.dto';
import { CupsService } from 'src/cups/cups.service';

@Injectable()
export class ShotsRepository {
  constructor(
    private readonly prismaService: PrismaService,
    private readonly cupsService: CupsService,
  ) {}

  async create(data: CreateShotDto) {
    return this.prismaService.shot.create({
      data,
    });
  }

  async findAll() {
    return this.prismaService.shot.findMany({
      include: {
        cup: true,
      },
    });
  }

  async findById(shotId: string) {
    return this.prismaService.shot.findUnique({
      where: { shotId },
    });
  }

  async update(shotId: string, data: UpdateShotDto) {
    if ((data.hit && !data.cupId) || (data.cupId && data.hit === undefined)) {
      throw new BadRequestException('hit and cupId must be provided together');
    }

    return this.prismaService.$transaction(async (tx) => {
      const updatedShot = await tx.shot.update({
        where: { shotId }, // 👈 vermutlich heißt es "id", nicht "shotId"
        data,
      });

      if (data.hit && data.cupId) {
        await this.cupsService.updateHitCup(data.cupId, true);
      }

      return updatedShot;
    });
  }
}
