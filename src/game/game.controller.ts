import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
  ParseUUIDPipe,
} from '@nestjs/common';
import { GameService } from './game.service';
import { CreateGameDto } from './dto/create-game.dto';
import { UpdateGameDto } from './dto/update-game.dto';
import { ApiBody } from '@nestjs/swagger';

@Controller('game')
export class GameController {
  constructor(private readonly gameService: GameService) {}

  @Post('create')
  @ApiBody({ type: CreateGameDto })
  create(@Body() createGameDto: CreateGameDto) {
    return this.gameService.create(createGameDto);
  }

  @Get()
  findAll() {
    return this.gameService.findAll();
  }

  @Get(':gameId')
  findOne(@Param('gameId') gameId: string) {
    return this.gameService.findOne(gameId);
  }

  @Patch(':gameId')
  update(
    @Param('gameId', ParseUUIDPipe) gameId: string,
    @Body() updateGameDto: UpdateGameDto,
  ) {
    return this.gameService.update(gameId, updateGameDto);
  }
}
