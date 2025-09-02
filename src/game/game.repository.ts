import { Injectable } from '@nestjs/common';
import { PrismaService } from 'nestjs-prisma';
import { CupsService } from 'src/cups/cups.service';
import { CreateGameDto } from './dto/create-game.dto';
import { UpdateGameDto } from './dto/update-game.dto';

@Injectable()
export class GameRepository {
  constructor(
    private readonly prisma: PrismaService,
    private readonly cupsService: CupsService, // Assuming you have a TypedEventEmitter for event handling
  ) {}

  async createGame(createGameDto: CreateGameDto) {
    const { gameId } = await this.prisma.game.create({
      data: {
        title: createGameDto.title,
        shots: { create: [] },
        cups: { create: [] },
      },
    });
    const data = await this.cupsService.init(gameId, createGameDto.cupCount);
    return { gameId, cups: data };
  }

  async findById(gameId: string) {
    return this.prisma.game.findUnique({
      where: { gameId },
      include: { cups: true },
    });
  }

  async findAll() {
    return this.prisma.game.findMany();
  }

  async update(id: string, updateGameDto: UpdateGameDto) {
    return this.prisma.game.update({
      where: { gameId: id },
      data: updateGameDto,
    });
  }
}
