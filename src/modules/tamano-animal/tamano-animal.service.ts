import { Injectable } from '@nestjs/common';
import { TamanoAnimalRepository } from './tamano-animal.repository';

@Injectable()
export class TamanoAnimalService {
  constructor(
    private readonly tamanoAnimalRepository: TamanoAnimalRepository,
  ) {}
}
