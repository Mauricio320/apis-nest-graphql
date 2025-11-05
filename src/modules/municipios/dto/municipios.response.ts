import { ObjectType } from '@nestjs/graphql';
import { MunicipiosEntity } from '../entities/municipios.entity';

@ObjectType()
export class MunicipiosResponse extends MunicipiosEntity {}
