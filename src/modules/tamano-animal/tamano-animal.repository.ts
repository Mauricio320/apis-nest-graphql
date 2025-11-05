import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { TamanoAnimalEntity } from './entities/tamano-animal.entity';

@Injectable()
export class TamanoAnimalRepository {
  constructor(
    @InjectRepository(TamanoAnimalEntity)
    private readonly rep: Repository<TamanoAnimalEntity>,
  ) {}

  findAllByIds(ids: number[]) {
    return this.rep
      .createQueryBuilder('tamano_animal')
      .where('tamano_animal.id IN (:...ids)', { ids })
      .getMany();
  }
}
