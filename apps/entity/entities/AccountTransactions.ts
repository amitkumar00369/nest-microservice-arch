import { Column, Entity, PrimaryGeneratedColumn } from "typeorm";

@Entity("account_transactions", { schema: "sindbad_db" })
export class AccountTransactions {
  @PrimaryGeneratedColumn({ type: "bigint", name: "id", unsigned: true })
  id: string;

  @Column("varchar", { name: "from_type", length: 255 })
  fromType: string;

  @Column("bigint", { name: "from_id" })
  fromId: string;

  @Column("decimal", { name: "current_balance", precision: 24, scale: 2 })
  currentBalance: string;

  @Column("decimal", { name: "amount", precision: 24, scale: 2 })
  amount: string;

  @Column("varchar", { name: "method", length: 255 })
  method: string;

  @Column("varchar", { name: "ref", nullable: true, length: 255 })
  ref: string | null;

  @Column("timestamp", { name: "created_at", nullable: true })
  createdAt: Date | null;

  @Column("timestamp", { name: "updated_at", nullable: true })
  updatedAt: Date | null;

  @Column("varchar", { name: "type", length: 20, default: () => "'collected'" })
  type: string;

  @Column("varchar", {
    name: "created_by",
    length: 20,
    default: () => "'admin'",
  })
  createdBy: string;
}
