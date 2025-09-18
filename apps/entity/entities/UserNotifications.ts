import { Column, Entity, PrimaryGeneratedColumn } from "typeorm";

@Entity("user_notifications", { schema: "sindbad_db" })
export class UserNotifications {
  @PrimaryGeneratedColumn({ type: "bigint", name: "id", unsigned: true })
  id: string;

  @Column("text", { name: "data", nullable: true })
  data: string | null;

  @Column("tinyint", { name: "status", width: 1, default: () => "'1'" })
  status: boolean;

  @Column("bigint", { name: "user_id", nullable: true, unsigned: true })
  userId: string | null;

  @Column("bigint", { name: "vendor_id", nullable: true, unsigned: true })
  vendorId: string | null;

  @Column("bigint", { name: "delivery_man_id", nullable: true, unsigned: true })
  deliveryManId: string | null;

  @Column("timestamp", { name: "created_at", nullable: true })
  createdAt: Date | null;

  @Column("timestamp", { name: "updated_at", nullable: true })
  updatedAt: Date | null;
}
