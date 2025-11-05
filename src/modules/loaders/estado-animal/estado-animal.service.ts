import { Injectable } from '@nestjs/common';
import { EstadoAnimalRepository } from 'src/modules/estado-animal/estado-animal.repository';

@Injectable()
export class EstadoAnimalLoaderService {
  constructor(
    private readonly estadoAnimalRepository: EstadoAnimalRepository,
  ) {}

  async findAllByIds(ids: number[]) {
    return this.estadoAnimalRepository.findAllByIds(ids);
  }
}
