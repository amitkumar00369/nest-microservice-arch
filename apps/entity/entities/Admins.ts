import { Column, Entity, Index, PrimaryGeneratedColumn } from "typeorm";

@Index("admins_email_unique", ["email"], { unique: true })
@Entity("admins", { schema: "sindbad_db" })
export class Admins {
  @PrimaryGeneratedColumn({ type: "bigint", name: "id", unsigned: true })
  id: string;

  @Column("varchar", { name: "f_name", nullable: true, length: 100 })
  fName: string | null;

  @Column("varchar", { name: "l_name", nullable: true, length: 100 })
  lName: string | null;

  @Column("varchar", { name: "phone", nullable: true, length: 20 })
  phone: string | null;

  @Column("varchar", { name: "email", unique: true, length: 100 })
  email: string;

  @Column("varchar", { name: "image", nullable: true, length: 100 })
  image: string | null;

  @Column("varchar", { name: "password", length: 100 })
  password: string;

  @Column("varchar", { name: "remember_token", nullable: true, length: 100 })
  rememberToken: string | null;

  @Column("timestamp", { name: "created_at", nullable: true })
  createdAt: Date | null;

  @Column("timestamp", { name: "updated_at", nullable: true })
  updatedAt: Date | null;

  @Column("bigint", { name: "role_id", unsigned: true })
  roleId: string;

  @Column("bigint", { name: "zone_id", nullable: true, unsigned: true })
  zoneId: string | null;

  @Column("tinyint", { name: "is_logged_in", width: 1, default: () => "'1'" })
  isLoggedIn: boolean;
}
