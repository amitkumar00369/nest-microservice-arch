import {
  Column,
  Entity,
  Index,
  JoinColumn,
  ManyToOne,
  PrimaryGeneratedColumn,
} from "typeorm";
import { Modules } from "./Modules";

@Index("order_transactions_zone_id_index", ["zoneId"], {})
@Index("order_transactions_module_id_foreign", ["moduleId"], {})
@Entity("order_transactions", { schema: "sindbad_db" })
export class OrderTransactions {
  @PrimaryGeneratedColumn({ type: "bigint", name: "id", unsigned: true })
  id: string;

  @Column("bigint", { name: "vendor_id", nullable: true, unsigned: true })
  vendorId: string | null;

  @Column("bigint", { name: "delivery_man_id", nullable: true, unsigned: true })
  deliveryManId: string | null;

  @Column("bigint", { name: "order_id", unsigned: true })
  orderId: string;

  @Column("decimal", { name: "order_amount", precision: 24, scale: 2 })
  orderAmount: string;

  @Column("decimal", {
    name: "store_amount",
    precision: 24,
    scale: 2,
    default: () => "'0.00'",
  })
  storeAmount: string;

  @Column("decimal", { name: "admin_commission", precision: 24, scale: 2 })
  adminCommission: string;

  @Column("varchar", { name: "received_by", length: 255 })
  receivedBy: string;

  @Column("varchar", { name: "status", nullable: true, length: 255 })
  status: string | null;

  @Column("timestamp", { name: "created_at", nullable: true })
  createdAt: Date | null;

  @Column("timestamp", { name: "updated_at", nullable: true })
  updatedAt: Date | null;

  @Column("decimal", {
    name: "delivery_charge",
    precision: 24,
    scale: 2,
    default: () => "'0.00'",
  })
  deliveryCharge: string;

  @Column("decimal", {
    name: "original_delivery_charge",
    precision: 24,
    scale: 2,
    default: () => "'0.00'",
  })
  originalDeliveryCharge: string;

  @Column("decimal", {
    name: "tax",
    precision: 24,
    scale: 2,
    default: () => "'0.00'",
  })
  tax: string;

  @Column("bigint", { name: "zone_id", nullable: true, unsigned: true })
  zoneId: string | null;

  @Column("bigint", { name: "module_id", unsigned: true })
  moduleId: string;

  @Column("bigint", {
    name: "parcel_catgory_id",
    nullable: true,
    unsigned: true,
  })
  parcelCatgoryId: string | null;

  @Column("double", {
    name: "dm_tips",
    precision: 24,
    scale: 2,
    default: () => "'0.00'",
  })
  dmTips: number;

  @Column("double", {
    name: "delivery_fee_comission",
    precision: 24,
    scale: 2,
    default: () => "'0.00'",
  })
  deliveryFeeComission: number;

  @Column("decimal", {
    name: "admin_expense",
    nullable: true,
    precision: 23,
    scale: 3,
    default: () => "'0.000'",
  })
  adminExpense: string | null;

  @Column("double", {
    name: "store_expense",
    nullable: true,
    precision: 23,
    scale: 3,
    default: () => "'0.000'",
  })
  storeExpense: number | null;

  @Column("double", {
    name: "discount_amount_by_store",
    nullable: true,
    precision: 23,
    scale: 3,
    default: () => "'0.000'",
  })
  discountAmountByStore: number | null;

  @Column("double", {
    name: "additional_charge",
    precision: 23,
    scale: 3,
    default: () => "'0.000'",
  })
  additionalCharge: number;

  @Column("double", {
    name: "extra_packaging_amount",
    precision: 23,
    scale: 3,
    default: () => "'0.000'",
  })
  extraPackagingAmount: number;

  @Column("double", {
    name: "ref_bonus_amount",
    precision: 23,
    scale: 3,
    default: () => "'0.000'",
  })
  refBonusAmount: number;

  @Column("double", {
    name: "commission_percentage",
    nullable: true,
    precision: 16,
    scale: 3,
    default: () => "'0.000'",
  })
  commissionPercentage: number | null;

  @Column("tinyint", { name: "is_subscribed", width: 1, default: () => "'0'" })
  isSubscribed: boolean;

  @ManyToOne(() => Modules, (modules) => modules.orderTransactions, {
    onDelete: "NO ACTION",
    onUpdate: "NO ACTION",
  })
  @JoinColumn([{ name: "module_id", referencedColumnName: "id" }])
  module: Modules;
}
