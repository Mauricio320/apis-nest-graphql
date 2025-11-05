import { Resolver } from '@nestjs/graphql';
import { EstadoAnimalService } from './estado-animal.service';
import { EstadoAnimalEntity } from './entities/estado-animal.entity';

@Resolver(() => EstadoAnimalEntity)
export class EstadoAnimalResolver {
  constructor(private readonly estadoAnimalService: EstadoAnimalService) {}
}
