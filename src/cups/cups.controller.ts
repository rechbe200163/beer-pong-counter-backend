import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
  ParseUUIDPipe,
  Query,
} from '@nestjs/common';
import { CupsService } from './cups.service';
import { CreateCupDto } from './dto/create-cup.dto';
import { UpdateCupDto } from './dto/update-cup.dto';
import { ApiBody } from '@nestjs/swagger';

@Controller('cups')
export class CupsController {
  constructor(private readonly cupsService: CupsService) {}

  @Post()
  create(@Body() createCupDto: CreateCupDto) {
    return this.cupsService.create(createCupDto);
  }

  @Get(':gameId')
  findAll(@Param('gameId', ParseUUIDPipe) gameId: string) {
    return this.cupsService.findAllGameId(gameId);
  }

  @Patch(':cupId')
  @ApiBody({
    type: UpdateCupDto,
  })
  update(
    @Param('cupId', ParseUUIDPipe) cupId: string,
    @Body() updateCupDto: UpdateCupDto,
  ) {
    return this.cupsService.update(cupId, updateCupDto);
  }
}
