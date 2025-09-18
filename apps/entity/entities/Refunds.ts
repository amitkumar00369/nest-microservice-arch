import { Column, Entity, PrimaryGeneratedColumn } from "typeorm";

@Entity("refunds", { schema: "sindbad_db" })
export class Refunds {
  @PrimaryGeneratedColumn({ type: "bigint", name: "id", unsigned: true })
  id: string;

  @Column("bigint", { name: "order_id", unsigned: true })
  orderId: string;

  @Column("bigint", { name: "user_id", unsigned: true })
  userId: string;

  @Column("varchar", { name: "order_status", length: 50 })
  orderStatus: string;

  @Column("varchar", { name: "image", nullable: true, length: 255 })
  image: string | null;

  @Column("varchar", { name: "customer_reason", nullable: true, length: 255 })
  customerReason: string | null;

  @Column("text", { name: "customer_note", nullable: true })
  customerNote: string | null;

  @Column("text", { name: "admin_note", nullable: true })
  adminNote: string | null;

  @Column("decimal", {
    name: "refund_amount",
    precision: 23,
    scale: 3,
    default: () => "'0.000'",
  })
  refundAmount: string;

  @Column("varchar", { name: "refund_status", length: 50 })
  refundStatus: string;

  @Column("varchar", { name: "refund_method", length: 100 })
  refundMethod: string;

  @Column("timestamp", { name: "created_at", nullable: true })
  createdAt: Date | null;

  @Column("timestamp", { name: "updated_at", nullable: true })
  updatedAt: Date | null;
}
