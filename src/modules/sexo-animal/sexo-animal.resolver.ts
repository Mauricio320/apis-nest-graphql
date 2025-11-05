import { Query, Resolver } from '@nestjs/graphql';
import { SexoAnimalEntity } from './entities/sexo-animal.entity';
import { SexoAnimalService } from './sexo-animal.service';

@Resolver()
export class SexoAnimalResolver {
  constructor(private readonly sexoAnimalService: SexoAnimalService) {}

  @Query(() => [SexoAnimalEntity])
  async sexoAnimal() {
    return this.sexoAnimalService.findAll();
  }
}
