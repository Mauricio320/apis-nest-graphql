import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { FilterAnimalInput } from './dto/animales.input';
import { AnimalesEntity } from './entities/animales.entity';
import { applyFiltersHelper } from 'src/common/helpers/applyFilters.helper';

@Injectable()
export class AnimalesRepository {
  constructor(
    @InjectRepository(AnimalesEntity)
    private readonly rep: Repository<AnimalesEntity>,
  ) {}

  findAll(filter: FilterAnimalInput) {
    const query = this.rep
      .createQueryBuilder('animales')
      .innerJoinAndSelect('animales.animalAlbergues', 'animalAlbergue')
      .select(['animales', 'animalAlbergue.id']);

    applyFiltersHelper(query, {
      'animales.sexo_id': filter.sexo_id,
      'animales.especie_id': filter.especie_id,
      'animales.municipio_id': filter.municipio_id,
      'animalAlbergue.es_perdido': filter.es_perdido,
    });
    return query.getMany();
  }
}
