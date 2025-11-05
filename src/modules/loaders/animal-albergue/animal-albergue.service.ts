import { Injectable } from '@nestjs/common';
import { AnimalAlbergueRepository } from 'src/modules/animal-albergue/animal-albergue.repository';

@Injectable()
export class AnimalAlbergueLoaderService {
  constructor(
    private readonly animalAlbergueRepository: AnimalAlbergueRepository,
  ) {}

  async findAllByAnimalIds(ids: number[]) {
    return this.animalAlbergueRepository.findAllByAnimalIds(ids);
  }
}
