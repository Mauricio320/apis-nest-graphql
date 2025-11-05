import { Field, ID, ObjectType } from '@nestjs/graphql';
import {
  Column,
  CreateDateColumn,
  Entity,
  PrimaryGeneratedColumn,
  UpdateDateColumn,
} from 'typeorm';

@ObjectType()
@Entity({ name: 'notificaciones_interesados' })
export class NotificacionesInteresadosEntity {
  @Field(() => ID)
  @PrimaryGeneratedColumn()
  id: number;

  @Field()
  @Column({ type: 'int4' })
  animal_albergue_id: number;

  @Field()
  @Column({ type: 'int4' })
  usuario_envia_id: number;

  @Field()
  @Column({ type: 'int4', nullable: true })
  usuario_responde_id: number;

  @Field()
  @Column({ type: 'bool', default: false })
  visto: boolean;

  @Field()
  @Column({ type: 'text', nullable: true })
  respuesta: string;

  @Field()
  @Column({ type: 'int4', nullable: true })
  tipo: number;

  @Field({ nullable: true })
  @Column({ type: 'bool', nullable: true })
  aprobado: boolean;

  @Field(() => Date)
  @CreateDateColumn({ type: 'timestamptz' })
  created_at: Date;

  @Field(() => Date)
  @UpdateDateColumn({ type: 'timestamptz' })
  updated_at: Date;
}
