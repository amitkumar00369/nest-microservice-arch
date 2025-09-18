import { Column, Entity, PrimaryGeneratedColumn } from "typeorm";

@Entity("admin_wallets", { schema: "sindbad_db" })
export class AdminWallets {
  @PrimaryGeneratedColumn({ type: "bigint", name: "id", unsigned: true })
  id: string;

  @Column("bigint", { name: "admin_id", unsigned: true })
  adminId: string;

  @Column("decimal", {
    name: "total_commission_earning",
    precision: 24,
    scale: 2,
    default: () => "'0.00'",
  })
  totalCommissionEarning: string;

  @Column("decimal", {
    name: "digital_received",
    precision: 24,
    scale: 2,
    default: () => "'0.00'",
  })
  digitalReceived: string;

  @Column("decimal", {
    name: "manual_received",
    precision: 24,
    scale: 2,
    default: () => "'0.00'",
  })
  manualReceived: string;

  @Column("timestamp", { name: "created_at", nullable: true })
  createdAt: Date | null;

  @Column("timestamp", { name: "updated_at", nullable: true })
  updatedAt: Date | null;

  @Column("decimal", {
    name: "delivery_charge",
    precision: 24,
    scale: 3,
    default: () => "'0.000'",
  })
  deliveryCharge: string;
}
