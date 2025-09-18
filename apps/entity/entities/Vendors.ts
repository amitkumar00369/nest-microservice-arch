import { Column, Entity, Index, PrimaryGeneratedColumn } from "typeorm";

@Index("vendors_phone_unique", ["phone"], { unique: true })
@Index("vendors_email_unique", ["email"], { unique: true })
@Entity("vendors", { schema: "sindbad_db" })
export class Vendors {
  @PrimaryGeneratedColumn({ type: "bigint", name: "id", unsigned: true })
  id: string;

  @Column("varchar", { name: "f_name", length: 100 })
  fName: string;

  @Column("varchar", { name: "l_name", nullable: true, length: 100 })
  lName: string | null;

  @Column("varchar", { name: "phone", unique: true, length: 20 })
  phone: string;

  @Column("varchar", { name: "email", unique: true, length: 100 })
  email: string;

  @Column("timestamp", { name: "email_verified_at", nullable: true })
  emailVerifiedAt: Date | null;

  @Column("varchar", { name: "password", length: 100 })
  password: string;

  @Column("varchar", { name: "remember_token", nullable: true, length: 100 })
  rememberToken: string | null;

  @Column("timestamp", { name: "created_at", nullable: true })
  createdAt: Date | null;

  @Column("timestamp", { name: "updated_at", nullable: true })
  updatedAt: Date | null;

  @Column("varchar", { name: "bank_name", nullable: true, length: 255 })
  bankName: string | null;

  @Column("varchar", { name: "branch", nullable: true, length: 255 })
  branch: string | null;

  @Column("varchar", { name: "holder_name", nullable: true, length: 255 })
  holderName: string | null;

  @Column("varchar", { name: "account_no", nullable: true, length: 255 })
  accountNo: string | null;

  @Column("varchar", { name: "image", nullable: true, length: 255 })
  image: string | null;

  @Column("tinyint", {
    name: "status",
    nullable: true,
    width: 1,
    default: () => "'1'",
  })
  status: boolean | null;

  @Column("varchar", { name: "firebase_token", nullable: true, length: 255 })
  firebaseToken: string | null;

  @Column("varchar", { name: "auth_token", nullable: true, length: 255 })
  authToken: string | null;
}
