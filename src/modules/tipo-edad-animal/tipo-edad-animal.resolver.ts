import { Resolver } from '@nestjs/graphql';
import { TipoEdadAnimalService } from './tipo-edad-animal.service';

@Resolver()
export class TipoEdadAnimalResolver {
  constructor(private readonly tipoEdadAnimalService: TipoEdadAnimalService) {}
}
