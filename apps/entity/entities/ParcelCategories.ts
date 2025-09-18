import {
  Column,
  Entity,
  Index,
  JoinColumn,
  ManyToOne,
  PrimaryGeneratedColumn,
} from "typeorm";
import { Modules } from "./Modules";

@Index("parcel_categories_name_unique", ["name"], { unique: true })
@Index("parcel_categories_module_id_foreign", ["moduleId"], {})
@Entity("parcel_categories", { schema: "sindbad_db" })
export class ParcelCategories {
  @PrimaryGeneratedColumn({ type: "bigint", name: "id", unsigned: true })
  id: string;

  @Column("varchar", { name: "image", nullable: true, length: 191 })
  image: string | null;

  @Column("varchar", { name: "name", unique: true, length: 191 })
  name: string;

  @Column("text", { name: "description" })
  description: string;

  @Column("tinyint", { name: "status", width: 1, default: () => "'1'" })
  status: boolean;

  @Column("int", { name: "orders_count", default: () => "'0'" })
  ordersCount: number;

  @Column("bigint", { name: "module_id", unsigned: true })
  moduleId: string;

  @Column("timestamp", { name: "created_at", nullable: true })
  createdAt: Date | null;

  @Column("timestamp", { name: "updated_at", nullable: true })
  updatedAt: Date | null;

  @Column("double", {
    name: "parcel_per_km_shipping_charge",
    nullable: true,
    precision: 23,
    scale: 2,
  })
  parcelPerKmShippingCharge: number | null;

  @Column("double", {
    name: "parcel_minimum_shipping_charge",
    nullable: true,
    precision: 23,
    scale: 2,
  })
  parcelMinimumShippingCharge: number | null;

  @ManyToOne(() => Modules, (modules) => modules.parcelCategories, {
    onDelete: "NO ACTION",
    onUpdate: "NO ACTION",
  })
  @JoinColumn([{ name: "module_id", referencedColumnName: "id" }])
  module: Modules;
}
