import { Injectable } from '@nestjs/common';
import { TamanoAnimalRepository } from 'src/modules/tamano-animal/tamano-animal.repository';

@Injectable()
export class TamanoAnimalLoaderService {
  constructor(
    private readonly tamanoAnimalRepository: TamanoAnimalRepository,
  ) {}

  async findAllByIds(ids: number[]) {
    return this.tamanoAnimalRepository.findAllByIds(ids);
  }
}
