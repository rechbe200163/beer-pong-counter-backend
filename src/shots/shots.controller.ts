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
import { ShotsService } from './shots.service';
import { CreateShotDto } from './dto/create-shot.dto';
import { UpdateShotDto } from './dto/update-shot.dto';
import { ApiBody } from '@nestjs/swagger';

@Controller('shots')
export class ShotsController {
  constructor(private readonly shotsService: ShotsService) {}

  @Post()
  @ApiBody({ type: CreateShotDto })
  create(@Body() createShotDto: CreateShotDto) {
    return this.shotsService.create(createShotDto);
  }

  @Get()
  findAll() {
    return this.shotsService.findAll();
  }

  @Get(':shotId')
  findOne(@Param('shotId', ParseUUIDPipe) shotId: string) {
    return this.shotsService.findOne(shotId);
  }

  @Patch(':shotId')
  update(
    @Param('shotId', ParseUUIDPipe) shotId: string,
    @Body() updateShotDto: UpdateShotDto,
  ) {
    return this.shotsService.update(shotId, updateShotDto);
  }
}
