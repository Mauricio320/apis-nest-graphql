import { Injectable } from '@nestjs/common';
import { TipoEdadAnimalRepository } from 'src/modules/tipo-edad-animal/tipo-edad-animal.repository';

@Injectable()
export class TipoEdadAnimalLoaderService {
  constructor(
    private readonly tipoEdadAnimalRepository: TipoEdadAnimalRepository,
  ) {}

  async findAllByIds(ids: number[]) {
    return this.tipoEdadAnimalRepository.findAllByIds(ids);
  }
}
