import { ObjectType } from '@nestjs/graphql';
import { SexoAnimalEntity } from '../entities/sexo-animal.entity';

@ObjectType()
export class SexoAnimalResponse extends SexoAnimalEntity {}
