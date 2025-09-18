import { Column, Entity, PrimaryGeneratedColumn } from "typeorm";

@Entity("user_infos", { schema: "sindbad_db" })
export class UserInfos {
  @PrimaryGeneratedColumn({ type: "bigint", name: "id", unsigned: true })
  id: string;

  @Column("varchar", { name: "f_name", nullable: true, length: 100 })
  fName: string | null;

  @Column("varchar", { name: "l_name", nullable: true, length: 100 })
  lName: string | null;

  @Column("varchar", { name: "phone", nullable: true, length: 20 })
  phone: string | null;

  @Column("varchar", { name: "email", nullable: true, length: 100 })
  email: string | null;

  @Column("varchar", { name: "image", nullable: true, length: 100 })
  image: string | null;

  @Column("bigint", { name: "admin_id", nullable: true, unsigned: true })
  adminId: string | null;

  @Column("bigint", { name: "user_id", nullable: true, unsigned: true })
  userId: string | null;

  @Column("bigint", { name: "vendor_id", nullable: true, unsigned: true })
  vendorId: string | null;

  @Column("bigint", { name: "deliveryman_id", nullable: true, unsigned: true })
  deliverymanId: string | null;

  @Column("timestamp", { name: "created_at", nullable: true })
  createdAt: Date | null;

  @Column("timestamp", { name: "updated_at", nullable: true })
  updatedAt: Date | null;
}
