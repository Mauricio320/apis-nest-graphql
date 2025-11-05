import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { EstadoAnimalEntity } from './entities/estado-animal.entity';

@Injectable()
export class EstadoAnimalRepository {
  constructor(
    @InjectRepository(EstadoAnimalEntity)
    private readonly rep: Repository<EstadoAnimalEntity>,
  ) {}

  findAllByIds(ids: number[]) {
    return this.rep
      .createQueryBuilder('estadoAnimal')
      .where('estadoAnimal.id IN (:...ids)', { ids })
      .getMany();
  }
}
