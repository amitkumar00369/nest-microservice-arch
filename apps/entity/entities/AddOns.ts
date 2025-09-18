import { Column, Entity, PrimaryGeneratedColumn } from "typeorm";

@Entity("add_ons", { schema: "sindbad_db" })
export class AddOns {
  @PrimaryGeneratedColumn({ type: "bigint", name: "id", unsigned: true })
  id: string;

  @Column("varchar", { name: "name", nullable: true, length: 191 })
  name: string | null;

  @Column("decimal", {
    name: "price",
    precision: 24,
    scale: 2,
    default: () => "'0.00'",
  })
  price: string;

  @Column("timestamp", { name: "created_at", nullable: true })
  createdAt: Date | null;

  @Column("timestamp", { name: "updated_at", nullable: true })
  updatedAt: Date | null;

  @Column("bigint", { name: "store_id", unsigned: true })
  storeId: string;

  @Column("tinyint", { name: "status", width: 1, default: () => "'1'" })
  status: boolean;
}
