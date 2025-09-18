import { Column, Entity, PrimaryGeneratedColumn } from "typeorm";

@Entity("wallet_payments", { schema: "sindbad_db" })
export class WalletPayments {
  @PrimaryGeneratedColumn({ type: "bigint", name: "id", unsigned: true })
  id: string;

  @Column("bigint", { name: "user_id", unsigned: true })
  userId: string;

  @Column("varchar", { name: "transaction_ref", nullable: true, length: 255 })
  transactionRef: string | null;

  @Column("decimal", {
    name: "amount",
    precision: 8,
    scale: 2,
    default: () => "'0.00'",
  })
  amount: string;

  @Column("varchar", { name: "payment_status", length: 50 })
  paymentStatus: string;

  @Column("varchar", { name: "payment_method", length: 100 })
  paymentMethod: string;

  @Column("timestamp", { name: "created_at", nullable: true })
  createdAt: Date | null;

  @Column("timestamp", { name: "updated_at", nullable: true })
  updatedAt: Date | null;
}
