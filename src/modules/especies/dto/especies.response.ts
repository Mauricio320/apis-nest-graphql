import { ObjectType } from '@nestjs/graphql';
import { EspeciesEntity } from '../entities/especies.entity';

@ObjectType()
export class EspeciesResponse extends EspeciesEntity {}
