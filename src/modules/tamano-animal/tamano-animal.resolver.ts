import { Resolver } from '@nestjs/graphql';
import { TamanoAnimalService } from './tamano-animal.service';

@Resolver()
export class TamanoAnimalResolver {
  constructor(private readonly tamanoAnimalService: TamanoAnimalService) {}
}
