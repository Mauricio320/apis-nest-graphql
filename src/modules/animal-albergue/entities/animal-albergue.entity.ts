import { Field, ID, ObjectType } from '@nestjs/graphql';
import {
  Column,
  CreateDateColumn,
  Entity,
  JoinColumn,
  ManyToOne,
  PrimaryGeneratedColumn,
  UpdateDateColumn,
} from 'typeorm';
import { AnimalesEntity } from '../../animales/entities/animales.entity';
import { AlberguesEntity } from '../../albergues/entities/albergues.entity';

@ObjectType()
@Entity({ name: 'animal_albergue' })
export class AnimalAlbergueEntity {
  @Field(() => ID)
  @PrimaryGeneratedColumn()
  id: number;

  @Field()
  @Column({ type: 'int4' })
  animal_id: number;

  @Field()
  @Column({ type: 'int4' })
  albergue_id: number;

  @Field(() => Number, { nullable: true })
  @Column({ type: 'int4', nullable: true })
  estado_id: number | null;

  @Field()
  @Column({ type: 'bool', default: false })
  es_perdido: boolean;

  @Field()
  @Column({ type: 'bool', default: true })
  activo: boolean;

  @Field(() => Date)
  @CreateDateColumn({ type: 'timestamptz' })
  created_at: Date;

  @Field(() => Date)
  @UpdateDateColumn({ type: 'timestamptz' })
  updated_at: Date;

  @Field(() => AnimalesEntity)
  @ManyToOne(() => AnimalesEntity)
  @JoinColumn({ name: 'animal_id' })
  animal: AnimalesEntity;

  @Field(() => AlberguesEntity)
  @ManyToOne(() => AlberguesEntity)
  @JoinColumn({ name: 'albergue_id' })
  albergue: AlberguesEntity;
}
