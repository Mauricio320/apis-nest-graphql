import { Field, ID, ObjectType } from '@nestjs/graphql';
import {
  Column,
  CreateDateColumn,
  Entity,
  OneToMany,
  PrimaryGeneratedColumn,
  UpdateDateColumn,
} from 'typeorm';
import { AnimalAlbergueEntity } from '../../animal-albergue/entities/animal-albergue.entity';

@ObjectType()
@Entity({ name: 'albergues' })
export class AlberguesEntity {
  @Field(() => ID)
  @PrimaryGeneratedColumn()
  id: number;

  @Field()
  @Column({ type: 'varchar' })
  nombre: string;

  @Field()
  @Column({ type: 'varchar' })
  direccion: string;

  @Field()
  @Column({ type: 'varchar' })
  telefono: string;

  @Field()
  @Column({ type: 'varchar' })
  celular: string;

  @Field()
  @Column({ type: 'int4' })
  municipio_id: number;

  @Field()
  @Column({ type: 'text' })
  descripcion: string;

  @Field()
  @Column({ type: 'text' })
  imagen: string;

  @Field()
  @Column({ type: 'int4' })
  tipo: number;

  @Field()
  @Column({ type: 'text' })
  email: string;

  @Field(() => Date)
  @CreateDateColumn({ type: 'timestamptz' })
  created_at: Date;

  @Field(() => Date)
  @UpdateDateColumn({ type: 'timestamptz' })
  updated_at: Date;

  @Field(() => [AnimalAlbergueEntity])
  @OneToMany(
    () => AnimalAlbergueEntity,
    (animalAlbergue) => animalAlbergue.albergue,
  )
  animalAlbergues: AnimalAlbergueEntity[];
}
