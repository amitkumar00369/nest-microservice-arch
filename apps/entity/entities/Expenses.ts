import { Column, Entity, PrimaryGeneratedColumn } from "typeorm";

@Entity("expenses", { schema: "sindbad_db" })
export class Expenses {
  @PrimaryGeneratedColumn({ type: "bigint", name: "id", unsigned: true })
  id: string;

  @Column("varchar", { name: "type", length: 255, default: () => "'custom'" })
  type: string;

  @Column("decimal", {
    name: "amount",
    precision: 23,
    scale: 3,
    default: () => "'0.000'",
  })
  amount: string;

  @Column("bigint", { name: "order_id", nullable: true, unsigned: true })
  orderId: string | null;

  @Column("timestamp", { name: "created_at", nullable: true })
  createdAt: Date | null;

  @Column("timestamp", { name: "updated_at", nullable: true })
  updatedAt: Date | null;

  @Column("text", { name: "description", nullable: true })
  description: string | null;

  @Column("varchar", {
    name: "created_by",
    nullable: true,
    length: 50,
    default: () => "'admin'",
  })
  createdBy: string | null;

  @Column("bigint", { name: "store_id", nullable: true, unsigned: true })
  storeId: string | null;

  @Column("bigint", { name: "delivery_man_id", nullable: true, unsigned: true })
  deliveryManId: string | null;

  @Column("bigint", { name: "user_id", nullable: true, unsigned: true })
  userId: string | null;
}
