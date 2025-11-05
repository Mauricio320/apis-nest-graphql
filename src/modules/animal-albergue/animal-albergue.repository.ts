import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { AnimalAlbergueEntity } from './entities/animal-albergue.entity';

@Injectable()
export class AnimalAlbergueRepository {
  constructor(
    @InjectRepository(AnimalAlbergueEntity)
    private readonly rep: Repository<AnimalAlbergueEntity>,
  ) {}

  findAllByAnimalIds(ids: number[]) {
    return this.rep
      .createQueryBuilder('animalAlbergue')
      .where('animalAlbergue.animal_id IN (:...ids)', { ids })
      .andWhere('animalAlbergue.activo = :activo', { activo: true })
      .getMany();
  }
}
