import { Column, Entity, PrimaryGeneratedColumn } from "typeorm";

@Entity("disbursement_details", { schema: "sindbad_db" })
export class DisbursementDetails {
  @PrimaryGeneratedColumn({ type: "bigint", name: "id", unsigned: true })
  id: string;

  @Column("bigint", { name: "disbursement_id", unsigned: true })
  disbursementId: string;

  @Column("bigint", { name: "store_id", nullable: true, unsigned: true })
  storeId: string | null;

  @Column("bigint", { name: "delivery_man_id", nullable: true, unsigned: true })
  deliveryManId: string | null;

  @Column("double", {
    name: "disbursement_amount",
    precision: 23,
    scale: 3,
    default: () => "'0.000'",
  })
  disbursementAmount: number;

  @Column("bigint", { name: "payment_method", unsigned: true })
  paymentMethod: string;

  @Column("varchar", {
    name: "status",
    length: 255,
    default: () => "'pending'",
  })
  status: string;

  @Column("timestamp", { name: "created_at", nullable: true })
  createdAt: Date | null;

  @Column("timestamp", { name: "updated_at", nullable: true })
  updatedAt: Date | null;
}
