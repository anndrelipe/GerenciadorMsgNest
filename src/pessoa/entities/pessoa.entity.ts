import { Recado } from 'src/recado/entities/recado.entity';
import {
  Column,
  CreateDateColumn,
  Entity,
  OneToMany,
  PrimaryGeneratedColumn,
  UpdateDateColumn,
} from 'typeorm';

@Entity()
export class Pessoa {
  @PrimaryGeneratedColumn()
  id?: number;

  @Column({ unique: true })
  email: string;

  @Column({ length: 255 })
  passwordHash: string;

  @Column({ length: 50 })
  nome: string;

  @OneToMany(() => Recado, (recado) => recado.destinatario)
  recadosRecebidos: Recado[];

  @OneToMany(() => Recado, (recado) => recado.remetente)
  recadosEnviados: Recado[];

  @CreateDateColumn()
  createdAt?: Date;

  @UpdateDateColumn()
  updatedAt?: Date;
}
