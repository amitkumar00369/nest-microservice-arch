import { Column, Entity, PrimaryGeneratedColumn } from "typeorm";

@Entity("delivery_man_wallets", { schema: "sindbad_db" })
export class DeliveryManWallets {
  @PrimaryGeneratedColumn({ type: "bigint", name: "id", unsigned: true })
  id: string;

  @Column("bigint", { name: "delivery_man_id", unsigned: true })
  deliveryManId: string;

  @Column("decimal", {
    name: "collected_cash",
    precision: 24,
    scale: 2,
    default: () => "'0.00'",
  })
  collectedCash: string;

  @Column("timestamp", { name: "created_at", nullable: true })
  createdAt: Date | null;

  @Column("timestamp", { name: "updated_at", nullable: true })
  updatedAt: Date | null;

  @Column("decimal", {
    name: "total_earning",
    precision: 24,
    scale: 2,
    default: () => "'0.00'",
  })
  totalEarning: string;

  @Column("decimal", {
    name: "total_withdrawn",
    precision: 24,
    scale: 2,
    default: () => "'0.00'",
  })
  totalWithdrawn: string;

  @Column("decimal", {
    name: "pending_withdraw",
    precision: 24,
    scale: 2,
    default: () => "'0.00'",
  })
  pendingWithdraw: string;
}
