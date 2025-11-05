import { Injectable } from '@nestjs/common';
import { AnimalAlbergueRepository } from './animal-albergue.repository';

@Injectable()
export class AnimalAlbergueService {
  constructor(
    private readonly animalAlbergueRepository: AnimalAlbergueRepository,
  ) {}
}
