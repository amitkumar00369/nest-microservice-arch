import { Column, Entity, Index, PrimaryGeneratedColumn } from "typeorm";

@Index("vendor_employees_email_unique", ["email"], { unique: true })
@Entity("vendor_employees", { schema: "sindbad_db" })
export class VendorEmployees {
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

  @Column("bigint", { name: "employee_role_id", unsigned: true })
  employeeRoleId: string;

  @Column("bigint", { name: "vendor_id", unsigned: true })
  vendorId: string;

  @Column("bigint", { name: "store_id", unsigned: true })
  storeId: string;

  @Column("varchar", { name: "password", length: 100 })
  password: string;

  @Column("tinyint", { name: "status", width: 1, default: () => "'1'" })
  status: boolean;

  @Column("varchar", { name: "remember_token", nullable: true, length: 100 })
  rememberToken: string | null;

  @Column("varchar", { name: "firebase_token", nullable: true, length: 255 })
  firebaseToken: string | null;

  @Column("varchar", { name: "auth_token", nullable: true, length: 255 })
  authToken: string | null;

  @Column("timestamp", { name: "created_at", nullable: true })
  createdAt: Date | null;

  @Column("timestamp", { name: "updated_at", nullable: true })
  updatedAt: Date | null;

  @Column("tinyint", { name: "is_logged_in", width: 1, default: () => "'1'" })
  isLoggedIn: boolean;
}
