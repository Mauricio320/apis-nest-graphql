import { Args, Parent, Query, ResolveField, Resolver } from '@nestjs/graphql';
import { AnimalAlbergueEntity } from '../animal-albergue/entities/animal-albergue.entity';
import { EspeciesEntity } from '../especies/entities/especies.entity';
import { AnimalAlbergueLoader } from '../loaders/animal-albergue/animal-albergue.loader';
import { EspecieLoader } from '../loaders/especies/especies.loader';
import { MunicipioLoader } from '../loaders/municipios/municipios.loader';
import { SexoAnimalLoader } from '../loaders/sexo-animal/sexo-animal.loader';
import { TamanoAnimalLoader } from '../loaders/tamano-animal/tamano-animal.loader';
import { TipoEdadAnimalLoader } from '../loaders/tipo-edad-animal/tipo-edad-animal.loader';
import { MunicipiosEntity } from '../municipios/entities/municipios.entity';
import { SexoAnimalEntity } from '../sexo-animal/entities/sexo-animal.entity';
import { TamanoAnimalEntity } from '../tamano-animal/entities/tamano-animal.entity';
import { TipoEdadAnimalEntity } from '../tipo-edad-animal/entities/tipo-edad-animal.entity';
import { AnimalesService } from './animales.service';
import { AnimalesEntity } from './entities/animales.entity';
import { FilterAnimalInput } from './dto/animales.input';

@Resolver(() => AnimalesEntity)
export class AnimalesResolver {
  constructor(
    private readonly animalesService: AnimalesService,
    private readonly animalAlbergueLoader: AnimalAlbergueLoader,
    private readonly tamanoAnimalLoader: TamanoAnimalLoader,
    private readonly tipoEdadLoader: TipoEdadAnimalLoader,
    private readonly sexoAnimalLoader: SexoAnimalLoader,
    private readonly municipioLoader: MunicipioLoader,
    private readonly especieLoader: EspecieLoader,
  ) {}

  @Query(() => [AnimalesEntity])
  async animales(@Args('filter') filter: FilterAnimalInput) {
    return this.animalesService.findAll(filter);
  }

  @ResolveField(() => MunicipiosEntity, { name: 'municipio' })
  getMunicipio(@Parent() animal: AnimalesEntity) {
    return this.municipioLoader.loader.load(animal.municipio_id);
  }

  @ResolveField(() => SexoAnimalEntity, { name: 'sexo' })
  getSexo(@Parent() animal: AnimalesEntity) {
    return this.sexoAnimalLoader.loader.load(animal.sexo_id);
  }

  @ResolveField(() => EspeciesEntity, { name: 'especie' })
  async getEspecie(@Parent() animal: AnimalesEntity) {
    return this.especieLoader.loader.load(animal.especie_id);
  }

  @ResolveField(() => TamanoAnimalEntity, { name: 'tamanoAnimal' })
  async getTamanoAnimal(@Parent() animal: AnimalesEntity) {
    return this.tamanoAnimalLoader.loader.load(animal.tamano_animal_id);
  }

  @ResolveField(() => TipoEdadAnimalEntity, { name: 'tipoEdad' })
  async getTipoEdadAnimal(@Parent() animal: AnimalesEntity) {
    return this.tipoEdadLoader.loader.load(animal.tipo_edad_id);
  }

  @ResolveField(() => AnimalAlbergueEntity, { name: 'animalAlbergue' })
  async getAnimalAlberque(@Parent() animal: AnimalesEntity) {
    return this.animalAlbergueLoader.loader.load(animal.id);
  }
}
