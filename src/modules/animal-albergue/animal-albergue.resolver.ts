import { Parent, ResolveField, Resolver } from '@nestjs/graphql';
import { AnimalAlbergueService } from './animal-albergue.service';
import { AlberguesEntity } from '../albergues/entities/albergues.entity';
import { AnimalAlbergueEntity } from './entities/animal-albergue.entity';
import { AlberguesLoader } from '../loaders/albergues/albergues.loader';
import { EstadoAnimalEntity } from '../estado-animal/entities/estado-animal.entity';
import { EstadoAnimalLoader } from '../loaders/estado-animal/estado-animal.loader';

@Resolver(() => AnimalAlbergueEntity)
export class AnimalAlbergueResolver {
  constructor(
    private readonly animalAlbergueService: AnimalAlbergueService,
    private readonly alberguesLoader: AlberguesLoader,
    private readonly estadoAnimalLoader: EstadoAnimalLoader,
  ) {}

  @ResolveField(() => AlberguesEntity, { name: 'albergue' })
  async getAlbergue(@Parent() animalAlbergue: AnimalAlbergueEntity) {
    return this.alberguesLoader.loader.load(animalAlbergue.albergue_id);
  }

  @ResolveField(() => EstadoAnimalEntity, { name: 'estado', nullable: true })
  async getEstado(@Parent() animalAlbergue: AnimalAlbergueEntity) {
    if (!animalAlbergue.estado_id) return null;
    return this.estadoAnimalLoader.loader.load(animalAlbergue.estado_id);
  }
}
