import { Column, Entity, Index, PrimaryGeneratedColumn } from "typeorm";

@Index("zones_name_unique", ["name"], { unique: true })
@Entity("zones", { schema: "sindbad_db" })
export class Zones {
  @PrimaryGeneratedColumn({ type: "bigint", name: "id", unsigned: true })
  id: string;

  @Column("varchar", { name: "name", unique: true, length: 255 })
  name: string;

  @Column("polygon", { name: "coordinates" })
  coordinates: string;

  @Column("tinyint", { name: "status", width: 1, default: () => "'1'" })
  status: boolean;

  @Column("timestamp", { name: "created_at", nullable: true })
  createdAt: Date | null;

  @Column("timestamp", { name: "updated_at", nullable: true })
  updatedAt: Date | null;

  @Column("varchar", { name: "store_wise_topic", nullable: true, length: 255 })
  storeWiseTopic: string | null;

  @Column("varchar", {
    name: "customer_wise_topic",
    nullable: true,
    length: 255,
  })
  customerWiseTopic: string | null;

  @Column("varchar", {
    name: "deliveryman_wise_topic",
    nullable: true,
    length: 255,
  })
  deliverymanWiseTopic: string | null;

  @Column("tinyint", {
    name: "cash_on_delivery",
    width: 1,
    default: () => "'0'",
  })
  cashOnDelivery: boolean;

  @Column("tinyint", {
    name: "digital_payment",
    width: 1,
    default: () => "'0'",
  })
  digitalPayment: boolean;

  @Column("double", {
    name: "increased_delivery_fee",
    precision: 8,
    scale: 2,
    default: () => "'0.00'",
  })
  increasedDeliveryFee: number;

  @Column("tinyint", {
    name: "increased_delivery_fee_status",
    width: 1,
    default: () => "'0'",
  })
  increasedDeliveryFeeStatus: boolean;

  @Column("varchar", {
    name: "increase_delivery_charge_message",
    nullable: true,
    length: 255,
  })
  increaseDeliveryChargeMessage: string | null;

  @Column("tinyint", {
    name: "offline_payment",
    width: 1,
    default: () => "'0'",
  })
  offlinePayment: boolean;

  @Column("varchar", { name: "display_name", nullable: true, length: 255 })
  displayName: string | null;
}
