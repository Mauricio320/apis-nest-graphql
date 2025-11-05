import { ObjectType } from '@nestjs/graphql';
import { AnimalesEntity } from '../entities/animales.entity';

@ObjectType()
export class AnimalesResponse extends AnimalesEntity {}
