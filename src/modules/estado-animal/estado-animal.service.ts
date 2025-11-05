import { Injectable } from '@nestjs/common';
import { EstadoAnimalRepository } from './estado-animal.repository';

@Injectable()
export class EstadoAnimalService {
  constructor(
    private readonly estadoAnimalRepository: EstadoAnimalRepository,
  ) {}
}
