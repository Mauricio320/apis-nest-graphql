import { Injectable } from '@nestjs/common';
import { TipoEdadAnimalRepository } from './tipo-edad-animal.repository';

@Injectable()
export class TipoEdadAnimalService {
  constructor(
    private readonly tipoEdadAnimalRepository: TipoEdadAnimalRepository,
  ) {}
}
