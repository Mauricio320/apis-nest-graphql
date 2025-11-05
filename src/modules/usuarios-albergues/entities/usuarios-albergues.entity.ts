import { Field, ID, ObjectType } from '@nestjs/graphql';
import {
  Column,
  CreateDateColumn,
  Entity,
  PrimaryGeneratedColumn,
  UpdateDateColumn,
} from 'typeorm';

@ObjectType()
@Entity({ name: 'usuarios_albergues' })
export class UsuariosAlberguesEntity {
  @Field(() => ID)
  @PrimaryGeneratedColumn()
  id: number;

  @Field()
  @Column({ type: 'int4' })
  usuario_id: number;

  @Field()
  @Column({ type: 'int4' })
  albergue_id: number;

  @Field()
  @Column({ type: 'bool', default: true })
  es_activo: boolean;

  @Field()
  @Column({ type: 'bool', default: false })
  es_propietario: boolean;

  @Field(() => Date)
  @CreateDateColumn({ type: 'timestamptz' })
  created_at: Date;

  @Field(() => Date)
  @UpdateDateColumn({ type: 'timestamptz' })
  updated_at: Date;
}
