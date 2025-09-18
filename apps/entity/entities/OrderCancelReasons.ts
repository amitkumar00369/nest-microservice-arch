import { Column, Entity, PrimaryGeneratedColumn } from "typeorm";

@Entity("order_cancel_reasons", { schema: "sindbad_db" })
export class OrderCancelReasons {
  @PrimaryGeneratedColumn({ type: "bigint", name: "id", unsigned: true })
  id: string;

  @Column("varchar", { name: "reason", length: 255 })
  reason: string;

  @Column("varchar", { name: "user_type", length: 50 })
  userType: string;

  @Column("tinyint", { name: "status", width: 1, default: () => "'1'" })
  status: boolean;

  @Column("timestamp", { name: "created_at", nullable: true })
  createdAt: Date | null;

  @Column("timestamp", { name: "updated_at", nullable: true })
  updatedAt: Date | null;
}
