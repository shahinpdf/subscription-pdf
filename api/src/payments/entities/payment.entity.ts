import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn } from 'typeorm';

@Entity('payments')
export class Payment {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column()
  userId: string;

  @Column()
  planId: string;

  @Column('int')
  amount: number;

  @Column()
  authority: string; // Zarinpal Authority

  @Column({ nullable: true })
  refId?: string; // Verify result

  @CreateDateColumn()
  createdAt: Date;

  @Column({ default: 'pending' })
  status: 'pending' | 'paid' | 'failed';
}
