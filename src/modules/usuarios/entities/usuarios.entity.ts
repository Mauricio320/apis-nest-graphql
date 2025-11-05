import { Field, ID, ObjectType } from '@nestjs/graphql';
import { AuthEntity } from 'src/modules/auth/entities/auth.entity';
import {
  Column,
  CreateDateColumn,
  Entity,
  JoinColumn,
  OneToOne,
  PrimaryGeneratedColumn,
  UpdateDateColumn,
} from 'typeorm';

@ObjectType()
@Entity({ name: 'usuarios' })
export class UsuariosEntity {
  @Field(() => ID)
  @PrimaryGeneratedColumn()
  id: number;

  @Field()
  @Column({ type: 'varchar', length: 100 })
  nombre: string;

  @Field()
  @Column({ type: 'varchar', length: 100 })
  apellidos: string;

  @Field()
  @Column({ type: 'varchar', length: 50 })
  numero_documento: string;

  @Field(() => Number)
  @Column({ type: 'int' })
  tipo_usuario_id: number;

  @Field(() => Number)
  @Column({ type: 'int' })
  tipo_persona_id: number;

  @Field(() => Number)
  @Column({ type: 'int' })
  tipo_documento_id: number;

  @Field(() => Number)
  @Column({ type: 'int' })
  tipo_voluntario_id: number;

  @Field(() => Number)
  @Column({ type: 'int' })
  municipio_id: number;

  @Field({ nullable: true })
  @Column({ type: 'text', nullable: true })
  direccion?: string;

  @Field({ nullable: true })
  @Column({ type: 'varchar', length: 20, nullable: true })
  celular?: string;

  @Field({ nullable: true })
  @Column({ type: 'text', nullable: true })
  imagen?: string;

  @Field()
  @Column({ type: 'varchar', length: 120, unique: true })
  correo: string;

  @Field({ nullable: true })
  @Column({ type: 'varchar', length: 10, nullable: true })
  dv?: string;

  @Field({ defaultValue: true })
  @Column({ type: 'boolean', default: true })
  estado: boolean;

  @Field({ nullable: true })
  @Column({ type: 'varchar', length: 50, nullable: true })
  rol?: string;

  @Field(() => Date)
  @CreateDateColumn({ type: 'timestamptz' })
  created_at: Date;

  @Field(() => Date)
  @UpdateDateColumn({ type: 'timestamptz' })
  updated_at: Date;

  @Field(() => AuthEntity)
  @JoinColumn({ name: 'authId' })
  @OneToOne(() => AuthEntity, (auth) => auth.usuario)
  auth?: AuthEntity;
}
