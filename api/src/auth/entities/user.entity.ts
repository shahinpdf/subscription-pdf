import { Entity, PrimaryGeneratedColumn, Column, OneToMany } from 'typeorm';
import { Subscription } from '../../subs/entities/subscription.entity';

@Entity('users')
export class User {
  @PrimaryGeneratedColumn('uuid')
  id!: string;

  @Column({ unique: true })
  email!: string;

  @Column()
  password!: string;

  @Column({ nullable: true })
  name?: string;

  // برای لاگین چند دستگاه (اختیاری)
  @Column('simple-array', { nullable: true })
  trustedDevices?: string[];

  @Column({ nullable: true })
  currentSessionId?: string;

  @OneToMany(() => Subscription, (s) => s.user, { cascade: true })
  subscriptions!: Subscription[];
}
