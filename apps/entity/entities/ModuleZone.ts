import { Column, Entity, PrimaryGeneratedColumn } from "typeorm";

@Entity("module_zone", { schema: "sindbad_db" })
export class ModuleZone {
  @PrimaryGeneratedColumn({ type: "bigint", name: "id", unsigned: true })
  id: string;

  @Column("bigint", { name: "module_id", unsigned: true })
  moduleId: string;

  @Column("bigint", { name: "zone_id", unsigned: true })
  zoneId: string;

  @Column("double", {
    name: "per_km_shipping_charge",
    nullable: true,
    precision: 23,
    scale: 2,
  })
  perKmShippingCharge: number | null;

  @Column("double", {
    name: "minimum_shipping_charge",
    nullable: true,
    precision: 23,
    scale: 2,
  })
  minimumShippingCharge: number | null;

  @Column("double", {
    name: "maximum_cod_order_amount",
    nullable: true,
    precision: 23,
    scale: 2,
  })
  maximumCodOrderAmount: number | null;

  @Column("double", {
    name: "maximum_shipping_charge",
    nullable: true,
    precision: 23,
    scale: 2,
  })
  maximumShippingCharge: number | null;
}
