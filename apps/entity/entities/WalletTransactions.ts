import { Column, Entity, PrimaryGeneratedColumn } from "typeorm";

@Entity("wallet_transactions", { schema: "sindbad_db" })
export class WalletTransactions {
  @PrimaryGeneratedColumn({ type: "bigint", name: "id", unsigned: true })
  id: string;

  @Column("bigint", { name: "user_id", nullable: true, unsigned: true })
  userId: string | null;

  @Column("char", { name: "transaction_id", length: 36 })
  transactionId: string;

  @Column("decimal", {
    name: "credit",
    precision: 24,
    scale: 3,
    default: () => "'0.000'",
  })
  credit: string;

  @Column("decimal", {
    name: "debit",
    precision: 24,
    scale: 3,
    default: () => "'0.000'",
  })
  debit: string;

  @Column("decimal", {
    name: "admin_bonus",
    precision: 24,
    scale: 3,
    default: () => "'0.000'",
  })
  adminBonus: string;

  @Column("decimal", {
    name: "balance",
    precision: 24,
    scale: 3,
    default: () => "'0.000'",
  })
  balance: string;

  @Column("varchar", { name: "transaction_type", nullable: true, length: 191 })
  transactionType: string | null;

  @Column("varchar", { name: "reference", nullable: true, length: 191 })
  reference: string | null;

  @Column("timestamp", { name: "created_at", nullable: true })
  createdAt: Date | null;

  @Column("timestamp", { name: "updated_at", nullable: true })
  updatedAt: Date | null;
}
