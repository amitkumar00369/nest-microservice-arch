import { enumType } from 'libs/utils/enum';
import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  UpdateDateColumn,
} from 'typeorm';

@Entity('users')
export class UserEntity {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ length: 50 })
  firstName: string;

  @Column({ length: 50 })
  lastName: string;

  @Column({ unique: true })
  email: string;

  @Column()
  password: string;

  @Column({ nullable: true })
  mobileNumber: string;

  @Column({ default: false })
  isDeleted: boolean;
  @Column({ nullable: true })
  profileImage: string; // new fiel @Column({nullable=true})

  @CreateDateColumn()
  createdAt: Date;

  @Column({
    type: 'enum',
    enum: Object.values(enumType.userType),
    default: enumType.userType.user, // or whatever key represents “user”
  })
  userType: enumType.userType;

  @UpdateDateColumn()
  updatedAt: Date;
}
