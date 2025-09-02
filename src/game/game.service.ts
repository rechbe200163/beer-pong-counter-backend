import { Injectable } from '@nestjs/common';
import { CreateGameDto } from './dto/create-game.dto';
import { UpdateGameDto } from './dto/update-game.dto';
import { GameRepository } from './game.repository';
import { transformResponse } from 'lib/utils';
import { GameEntity } from './entities/game.entity';

@Injectable()
export class GameService {
  constructor(private readonly gameRepository: GameRepository) {}
  create(createGameDto: CreateGameDto) {
    return this.gameRepository.createGame(createGameDto);
  }

  async findAll(): Promise<GameEntity[]> {
    const games = await this.gameRepository.findAll();
    return games.map((game) => transformResponse(GameEntity, game));
  }

  async findOne(id: string): Promise<GameEntity> {
    const game = await this.gameRepository.findById(id);
    return transformResponse(GameEntity, game);
  }

  async update(id: string, updateGameDto: UpdateGameDto): Promise<GameEntity> {
    const updatedGame = await this.gameRepository.update(id, updateGameDto);
    return transformResponse(GameEntity, updatedGame);
  }
}
