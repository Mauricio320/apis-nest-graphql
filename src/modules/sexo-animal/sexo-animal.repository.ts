import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { SexoAnimalEntity } from './entities/sexo-animal.entity';

@Injectable()
export class SexoAnimalRepository {
  constructor(
    @InjectRepository(SexoAnimalEntity)
    private readonly rep: Repository<SexoAnimalEntity>,
  ) {}

  findAll() {
    return this.rep
      .createQueryBuilder('sexo_animal')
      .orderBy('sexo_animal.nombre', 'ASC')
      .getMany();
  }

  findOne(id: number) {
    return this.rep
      .createQueryBuilder('sexo_animal')
      .where('sexo_animal.id = :id', { id })
      .getOne();
  }

  findAllByIds(ids: number[]) {
    return this.rep
      .createQueryBuilder('sexo_animal')
      .where('sexo_animal.id IN (:...ids)', { ids })
      .getMany();
  }
}
