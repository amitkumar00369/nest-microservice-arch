import { Column, Entity, PrimaryGeneratedColumn } from "typeorm";

@Entity("disbursements", { schema: "sindbad_db" })
export class Disbursements {
  @PrimaryGeneratedColumn({ type: "bigint", name: "id", unsigned: true })
  id: string;

  @Column("varchar", { name: "title", length: 255 })
  title: string;

  @Column("text", { name: "description", nullable: true })
  description: string | null;

  @Column("double", {
    name: "total_amount",
    precision: 23,
    scale: 3,
    default: () => "'0.000'",
  })
  totalAmount: number;

  @Column("varchar", {
    name: "status",
    length: 255,
    default: () => "'pending'",
  })
  status: string;

  @Column("varchar", { name: "created_for", length: 255 })
  createdFor: string;

  @Column("timestamp", { name: "created_at", nullable: true })
  createdAt: Date | null;

  @Column("timestamp", { name: "updated_at", nullable: true })
  updatedAt: Date | null;
}
