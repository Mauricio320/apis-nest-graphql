import { Field, ID, ObjectType } from '@nestjs/graphql';
import {
  Column,
  CreateDateColumn,
  Entity,
  JoinColumn,
  ManyToOne,
  OneToMany,
  OneToOne,
  PrimaryGeneratedColumn,
  UpdateDateColumn,
} from 'typeorm';
import { MunicipiosEntity } from '../../municipios/entities/municipios.entity';
import { SexoAnimalEntity } from 'src/modules/sexo-animal/entities/sexo-animal.entity';
import { EspeciesEntity } from 'src/modules/especies/entities/especies.entity';
import { TamanoAnimalEntity } from 'src/modules/tamano-animal/entities/tamano-animal.entity';
import { TipoEdadAnimalEntity } from 'src/modules/tipo-edad-animal/entities/tipo-edad-animal.entity';
import { AnimalAlbergueEntity } from '../../animal-albergue/entities/animal-albergue.entity';

@ObjectType()
@Entity({ name: 'animales' })
export class AnimalesEntity {
  @Field(() => ID)
  @PrimaryGeneratedColumn()
  id: number;

  @Field()
  @Column({ type: 'varchar', length: 255 })
  nombre: string;

  @Field()
  @Column({ type: 'int4' })
  especie_id: number;

  @Column({ type: 'int4' })
  municipio_id: number;

  @Field()
  @Column({ type: 'int4' })
  sexo_id: number;

  @Field()
  @Column({ type: 'int4' })
  tamano_animal_id: number;

  @Field()
  @Column({ type: 'int4' })
  tipo_edad_id: number;

  @Field()
  @Column({ type: 'int4' })
  edad: number;

  @Field()
  @Column({ type: 'numeric' })
  peso: number;

  @Field()
  @Column({ type: 'bool', default: false })
  esta_desparasitado: boolean;

  @Field()
  @Column({ type: 'bool', default: false })
  esta_vacunado: boolean;

  @Field()
  @Column({ type: 'bool', default: false })
  esta_esterilizado: boolean;

  @Field({ nullable: true })
  @Column({ type: 'varchar', nullable: true })
  imagen_url: string;

  @Field(() => Date)
  @CreateDateColumn({ type: 'timestamp' })
  created_at: Date;

  @Field(() => Date)
  @UpdateDateColumn({ type: 'timestamp' })
  updated_at: Date;

  @Field(() => MunicipiosEntity)
  @ManyToOne(() => MunicipiosEntity)
  @JoinColumn({ name: 'municipio_id' })
  municipio: MunicipiosEntity;

  @Field(() => SexoAnimalEntity)
  @ManyToOne(() => SexoAnimalEntity)
  @JoinColumn({ name: 'sexo_id' })
  sexo: SexoAnimalEntity;

  @Field(() => EspeciesEntity)
  @ManyToOne(() => EspeciesEntity)
  @JoinColumn({ name: 'especie_id' })
  especie: EspeciesEntity;

  @Field(() => TamanoAnimalEntity)
  @ManyToOne(() => TamanoAnimalEntity)
  @JoinColumn({ name: 'tamano_animal_id' })
  tamanoAnimal: TamanoAnimalEntity;

  @Field(() => TipoEdadAnimalEntity)
  @ManyToOne(() => TipoEdadAnimalEntity)
  @JoinColumn({ name: 'tipo_edad_id' })
  tipoEdad: TipoEdadAnimalEntity;

  @Field(() => [AnimalAlbergueEntity])
  @OneToMany(
    () => AnimalAlbergueEntity,
    (animalAlbergue) => animalAlbergue.animal,
  )
  animalAlbergues: AnimalAlbergueEntity[];

  @Field(() => AnimalAlbergueEntity)
  @OneToOne(
    () => AnimalAlbergueEntity,
    (animalAlbergue) => animalAlbergue.animal,
  )
  animalAlbergue: AnimalAlbergueEntity;
}
