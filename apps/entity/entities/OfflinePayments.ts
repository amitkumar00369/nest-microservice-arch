import { Column, Entity, PrimaryGeneratedColumn } from "typeorm";

@Entity("offline_payments", { schema: "sindbad_db" })
export class OfflinePayments {
  @PrimaryGeneratedColumn({ type: "bigint", name: "id", unsigned: true })
  id: string;

  @Column("bigint", { name: "order_id", unsigned: true })
  orderId: string;

  @Column("longtext", { name: "payment_info", nullable: true })
  paymentInfo: string | null;

  @Column("varchar", { name: "status", length: 10, default: () => "'pending'" })
  status: string;

  @Column("text", { name: "note", nullable: true })
  note: string | null;

  @Column("text", { name: "customer_note", nullable: true })
  customerNote: string | null;

  @Column("text", { name: "method_fields", nullable: true })
  methodFields: string | null;

  @Column("timestamp", { name: "created_at", nullable: true })
  createdAt: Date | null;

  @Column("timestamp", { name: "updated_at", nullable: true })
  updatedAt: Date | null;
}
