
import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  UpdateDateColumn,
  ManyToOne,
  JoinColumn,
} from 'typeorm';
import { UserEntity } from './user.entities';


@Entity('cardData')
export class cardEntity {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ type: 'uuid' })
  userId: string; // <-- actual FK column

  @ManyToOne(() => UserEntity, (user) => user.cards, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'userId' })
  user: UserEntity;

  @Column({ default: '12345678' })
  cardId: string;

  @Column({ default: '08' })
  expMonth: string;

  @Column({ default: '2032' })
  expYear: string;

  @Column({ default: '12345678' })
  cardNumber: string;

  @Column({ default: 'sbi' })
  name: string;

  @Column({ default: 'kfc' })
  brand: string;
  @Column({ default: '1234' })
  last4: string;

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;
}
