import { Column, Entity, PrimaryGeneratedColumn } from "typeorm";

@Entity("provide_d_m_earnings", { schema: "sindbad_db" })
export class ProvideDMEarnings {
  @PrimaryGeneratedColumn({ type: "bigint", name: "id", unsigned: true })
  id: string;

  @Column("bigint", { name: "delivery_man_id", unsigned: true })
  deliveryManId: string;

  @Column("decimal", {
    name: "amount",
    precision: 24,
    scale: 2,
    default: () => "'0.00'",
  })
  amount: string;

  @Column("varchar", { name: "method", nullable: true, length: 255 })
  method: string | null;

  @Column("varchar", { name: "ref", nullable: true, length: 255 })
  ref: string | null;

  @Column("timestamp", { name: "created_at", nullable: true })
  createdAt: Date | null;

  @Column("timestamp", { name: "updated_at", nullable: true })
  updatedAt: Date | null;
}
