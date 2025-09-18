import { Column, Entity, PrimaryGeneratedColumn } from "typeorm";

@Entity("discounts", { schema: "sindbad_db" })
export class Discounts {
  @PrimaryGeneratedColumn({ type: "bigint", name: "id", unsigned: true })
  id: string;

  @Column("date", { name: "start_date", nullable: true })
  startDate: string | null;

  @Column("date", { name: "end_date", nullable: true })
  endDate: string | null;

  @Column("time", { name: "start_time", nullable: true })
  startTime: string | null;

  @Column("time", { name: "end_time", nullable: true })
  endTime: string | null;

  @Column("decimal", {
    name: "min_purchase",
    precision: 24,
    scale: 2,
    default: () => "'0.00'",
  })
  minPurchase: string;

  @Column("decimal", {
    name: "max_discount",
    precision: 24,
    scale: 2,
    default: () => "'0.00'",
  })
  maxDiscount: string;

  @Column("decimal", {
    name: "discount",
    precision: 24,
    scale: 2,
    default: () => "'0.00'",
  })
  discount: string;

  @Column("varchar", {
    name: "discount_type",
    length: 15,
    default: () => "'percentage'",
  })
  discountType: string;

  @Column("bigint", { name: "store_id", unsigned: true })
  storeId: string;

  @Column("timestamp", { name: "created_at", nullable: true })
  createdAt: Date | null;

  @Column("timestamp", { name: "updated_at", nullable: true })
  updatedAt: Date | null;
}
