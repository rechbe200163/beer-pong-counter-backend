import { Injectable } from '@nestjs/common';
import { CreateShotDto } from './dto/create-shot.dto';
import { UpdateShotDto } from './dto/update-shot.dto';
import { ShotsRepository } from './shots.repository';

@Injectable()
export class ShotsService {
  constructor(private readonly shotsRepository: ShotsRepository) {}
  create(createShotDto: CreateShotDto) {
    return this.shotsRepository.create(createShotDto);
  }

  findAll() {
    return this.shotsRepository.findAll();
  }

  findOne(shotId: string) {
    return this.shotsRepository.findById(shotId);
  }

  update(shotId: string, updateShotDto: UpdateShotDto) {
    return this.shotsRepository.update(shotId, updateShotDto);
  }
}
