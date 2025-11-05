import { Field, ID, ObjectType } from '@nestjs/graphql';
import {
  Column,
  CreateDateColumn,
  Entity,
  PrimaryGeneratedColumn,
  UpdateDateColumn,
} from 'typeorm';

@ObjectType()
@Entity({ name: 'solicitudes_adopcion_apadrinamiento' })
export class SolicitudesAdopcionApadrinamientoEntity {
  @Field(() => ID)
  @PrimaryGeneratedColumn()
  id: number;

  @Field()
  @Column({ type: 'int4' })
  estado_id: number;

  @Field()
  @Column({ type: 'int4' })
  animal_albergue_id: number;

  @Field()
  @Column({ type: 'int4' })
  usuario_adoptante_id: number;

  @Field()
  @Column({ type: 'int4', nullable: true })
  usuario_entrega_id: number;

  @Field()
  @Column({ type: 'text', nullable: true })
  observaciones: string;

  @Field()
  @Column({ type: 'bool', nullable: true, default: true })
  activo: boolean;

  @Field(() => Date)
  @Column({ type: 'timestamp', nullable: true })
  fecha_solicitud: Date;

  @Field(() => Date)
  @CreateDateColumn({ type: 'timestamptz' })
  created_at: Date;

  @Field(() => Date)
  @UpdateDateColumn({ type: 'timestamptz' })
  updated_at: Date;
}
