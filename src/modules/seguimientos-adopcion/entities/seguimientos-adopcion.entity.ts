import { Field, ID, ObjectType } from '@nestjs/graphql';
import {
  Column,
  CreateDateColumn,
  Entity,
  PrimaryGeneratedColumn,
  UpdateDateColumn,
} from 'typeorm';

@ObjectType()
@Entity({ name: 'seguimientos_adopcion' })
export class SeguimientosAdopcionEntity {
  @Field(() => ID)
  @PrimaryGeneratedColumn()
  id: number;

  @Field()
  @Column({ type: 'int4' })
  solicitud_id: number;

  @Field()
  @Column({ type: 'int4' })
  usuario_seguimiento_id: number;

  @Field()
  @Column({ type: 'text', nullable: true })
  observaciones: string;

  @Field()
  @Column({ type: 'bool', nullable: true, default: true })
  activo: boolean;

  @Field(() => Date)
  @Column({ type: 'timestamp', nullable: true })
  fecha_seguimiento: Date;

  @Field(() => Date)
  @CreateDateColumn({ type: 'timestamptz' })
  created_at: Date;

  @Field(() => Date)
  @UpdateDateColumn({ type: 'timestamptz' })
  updated_at: Date;
}
