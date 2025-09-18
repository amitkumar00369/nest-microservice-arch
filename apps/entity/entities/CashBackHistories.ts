import { Column, Entity, PrimaryGeneratedColumn } from "typeorm";

@Entity("cash_back_histories", { schema: "sindbad_db" })
export class CashBackHistories {
  @PrimaryGeneratedColumn({ type: "bigint", name: "id", unsigned: true })
  id: string;

  @Column("bigint", { name: "cash_back_id", nullable: true, unsigned: true })
  cashBackId: string | null;

  @Column("bigint", { name: "order_id", nullable: true, unsigned: true })
  orderId: string | null;

  @Column("bigint", { name: "user_id", nullable: true, unsigned: true })
  userId: string | null;

  @Column("varchar", { name: "cashback_type", length: 255 })
  cashbackType: string;

  @Column("double", {
    name: "calculated_amount",
    precision: 23,
    scale: 3,
    default: () => "'0.000'",
  })
  calculatedAmount: number;

  @Column("double", {
    name: "cashback_amount",
    precision: 23,
    scale: 3,
    default: () => "'0.000'",
  })
  cashbackAmount: number;

  @Column("double", {
    name: "min_purchase",
    precision: 23,
    scale: 3,
    default: () => "'0.000'",
  })
  minPurchase: number;

  @Column("double", {
    name: "max_discount",
    precision: 23,
    scale: 3,
    default: () => "'0.000'",
  })
  maxDiscount: number;

  @Column("timestamp", { name: "created_at", nullable: true })
  createdAt: Date | null;

  @Column("timestamp", { name: "updated_at", nullable: true })
  updatedAt: Date | null;
}
