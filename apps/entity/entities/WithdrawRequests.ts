import { Column, Entity, PrimaryGeneratedColumn } from "typeorm";

@Entity("withdraw_requests", { schema: "sindbad_db" })
export class WithdrawRequests {
  @PrimaryGeneratedColumn({ type: "bigint", name: "id", unsigned: true })
  id: string;

  @Column("bigint", { name: "vendor_id", nullable: true, unsigned: true })
  vendorId: string | null;

  @Column("bigint", { name: "admin_id", nullable: true, unsigned: true })
  adminId: string | null;

  @Column("varchar", { name: "transaction_note", nullable: true, length: 255 })
  transactionNote: string | null;

  @Column("decimal", {
    name: "amount",
    precision: 23,
    scale: 3,
    default: () => "'0.000'",
  })
  amount: string;

  @Column("tinyint", { name: "approved", width: 1, default: () => "'0'" })
  approved: boolean;

  @Column("timestamp", { name: "created_at", nullable: true })
  createdAt: Date | null;

  @Column("timestamp", { name: "updated_at", nullable: true })
  updatedAt: Date | null;

  @Column("bigint", { name: "delivery_man_id", nullable: true, unsigned: true })
  deliveryManId: string | null;

  @Column("bigint", {
    name: "withdrawal_method_id",
    nullable: true,
    unsigned: true,
  })
  withdrawalMethodId: string | null;

  @Column("longtext", { name: "withdrawal_method_fields", nullable: true })
  withdrawalMethodFields: string | null;

  @Column("varchar", { name: "type", length: 20, default: () => "'manual'" })
  type: string;
}
