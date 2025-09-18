import {
  Column,
  Entity,
  Index,
  JoinColumn,
  ManyToOne,
  PrimaryGeneratedColumn,
} from "typeorm";
import { Modules } from "./Modules";

@Index("zone_id", ["zoneId"], {})
@Index("orders_module_id_foreign", ["moduleId"], {})
@Entity("orders", { schema: "sindbad_db" })
export class Orders {
  @PrimaryGeneratedColumn({ type: "bigint", name: "id", unsigned: true })
  id: string;

  @Column("bigint", { name: "user_id", nullable: true, unsigned: true })
  userId: string | null;

  @Column("decimal", {
    name: "order_amount",
    precision: 24,
    scale: 2,
    default: () => "'0.00'",
  })
  orderAmount: string;

  @Column("decimal", {
    name: "coupon_discount_amount",
    precision: 24,
    scale: 2,
    default: () => "'0.00'",
  })
  couponDiscountAmount: string;

  @Column("varchar", {
    name: "coupon_discount_title",
    nullable: true,
    length: 255,
  })
  couponDiscountTitle: string | null;

  @Column("varchar", {
    name: "payment_status",
    length: 255,
    default: () => "'unpaid'",
  })
  paymentStatus: string;

  @Column("varchar", {
    name: "order_status",
    length: 255,
    default: () => "'pending'",
  })
  orderStatus: string;

  @Column("decimal", {
    name: "total_tax_amount",
    precision: 24,
    scale: 2,
    default: () => "'0.00'",
  })
  totalTaxAmount: string;

  @Column("varchar", { name: "payment_method", nullable: true, length: 30 })
  paymentMethod: string | null;

  @Column("varchar", {
    name: "transaction_reference",
    nullable: true,
    length: 30,
  })
  transactionReference: string | null;

  @Column("bigint", { name: "delivery_address_id", nullable: true })
  deliveryAddressId: string | null;

  @Column("bigint", { name: "delivery_man_id", nullable: true, unsigned: true })
  deliveryManId: string | null;

  @Column("varchar", { name: "coupon_code", nullable: true, length: 255 })
  couponCode: string | null;

  @Column("text", { name: "order_note", nullable: true })
  orderNote: string | null;

  @Column("varchar", {
    name: "order_type",
    length: 255,
    default: () => "'delivery'",
  })
  orderType: string;

  @Column("tinyint", { name: "checked", width: 1, default: () => "'0'" })
  checked: boolean;

  @Column("bigint", { name: "store_id", nullable: true, unsigned: true })
  storeId: string | null;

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

  @Column("timestamp", { name: "schedule_at", nullable: true })
  scheduleAt: Date | null;

  @Column("varchar", { name: "callback", nullable: true, length: 255 })
  callback: string | null;

  @Column("varchar", { name: "otp", nullable: true, length: 255 })
  otp: string | null;

  @Column("timestamp", { name: "pending", nullable: true })
  pending: Date | null;

  @Column("timestamp", { name: "accepted", nullable: true })
  accepted: Date | null;

  @Column("timestamp", { name: "confirmed", nullable: true })
  confirmed: Date | null;

  @Column("timestamp", { name: "processing", nullable: true })
  processing: Date | null;

  @Column("timestamp", { name: "handover", nullable: true })
  handover: Date | null;

  @Column("timestamp", { name: "picked_up", nullable: true })
  pickedUp: Date | null;

  @Column("timestamp", { name: "delivered", nullable: true })
  delivered: Date | null;

  @Column("timestamp", { name: "canceled", nullable: true })
  canceled: Date | null;

  @Column("timestamp", { name: "refund_requested", nullable: true })
  refundRequested: Date | null;

  @Column("timestamp", { name: "refunded", nullable: true })
  refunded: Date | null;

  @Column("text", { name: "delivery_address", nullable: true })
  deliveryAddress: string | null;

  @Column("tinyint", { name: "scheduled", width: 1, default: () => "'0'" })
  scheduled: boolean;

  @Column("decimal", {
    name: "store_discount_amount",
    precision: 24,
    scale: 2,
    default: () => "'0.00'",
  })
  storeDiscountAmount: string;

  @Column("decimal", {
    name: "original_delivery_charge",
    precision: 24,
    scale: 2,
    default: () => "'0.00'",
  })
  originalDeliveryCharge: string;

  @Column("timestamp", { name: "failed", nullable: true })
  failed: Date | null;

  @Column("decimal", {
    name: "adjusment",
    precision: 24,
    scale: 2,
    default: () => "'0.00'",
  })
  adjusment: string;

  @Column("tinyint", { name: "edited", width: 1, default: () => "'0'" })
  edited: boolean;

  @Column("varchar", { name: "delivery_time", nullable: true, length: 255 })
  deliveryTime: string | null;

  @Column("bigint", { name: "zone_id", nullable: true, unsigned: true })
  zoneId: string | null;

  @Column("bigint", { name: "module_id", unsigned: true })
  moduleId: string;

  @Column("text", { name: "order_attachment", nullable: true })
  orderAttachment: string | null;

  @Column("double", {
    name: "distance",
    precision: 16,
    scale: 3,
    default: () => "'0.000'",
  })
  distance: number;

  @Column("bigint", {
    name: "parcel_category_id",
    nullable: true,
    unsigned: true,
  })
  parcelCategoryId: string | null;

  @Column("longtext", { name: "receiver_details", nullable: true })
  receiverDetails: string | null;

  @Column("enum", {
    name: "charge_payer",
    nullable: true,
    enum: ["sender", "receiver"],
  })
  chargePayer: "sender" | "receiver" | null;

  @Column("double", {
    name: "dm_tips",
    precision: 24,
    scale: 2,
    default: () => "'0.00'",
  })
  dmTips: number;

  @Column("varchar", { name: "free_delivery_by", nullable: true, length: 255 })
  freeDeliveryBy: string | null;

  @Column("timestamp", { name: "refund_request_canceled", nullable: true })
  refundRequestCanceled: Date | null;

  @Column("tinyint", {
    name: "prescription_order",
    width: 1,
    default: () => "'0'",
  })
  prescriptionOrder: boolean;

  @Column("varchar", { name: "tax_status", nullable: true, length: 50 })
  taxStatus: string | null;

  @Column("bigint", { name: "dm_vehicle_id", nullable: true, unsigned: true })
  dmVehicleId: string | null;

  @Column("varchar", {
    name: "cancellation_reason",
    nullable: true,
    length: 255,
  })
  cancellationReason: string | null;

  @Column("varchar", { name: "canceled_by", nullable: true, length: 50 })
  canceledBy: string | null;

  @Column("varchar", { name: "coupon_created_by", nullable: true, length: 50 })
  couponCreatedBy: string | null;

  @Column("varchar", {
    name: "discount_on_product_by",
    length: 50,
    default: () => "'vendor'",
  })
  discountOnProductBy: string;

  @Column("varchar", { name: "processing_time", nullable: true, length: 10 })
  processingTime: string | null;

  @Column("varchar", {
    name: "unavailable_item_note",
    nullable: true,
    length: 255,
  })
  unavailableItemNote: string | null;

  @Column("tinyint", { name: "cutlery", width: 1, default: () => "'0'" })
  cutlery: boolean;

  @Column("text", { name: "delivery_instruction", nullable: true })
  deliveryInstruction: string | null;

  @Column("double", {
    name: "tax_percentage",
    nullable: true,
    precision: 24,
    scale: 3,
  })
  taxPercentage: number | null;

  @Column("double", {
    name: "additional_charge",
    precision: 23,
    scale: 3,
    default: () => "'0.000'",
  })
  additionalCharge: number;

  @Column("text", { name: "order_proof", nullable: true })
  orderProof: string | null;

  @Column("double", {
    name: "partially_paid_amount",
    precision: 23,
    scale: 3,
    default: () => "'0.000'",
  })
  partiallyPaidAmount: number;

  @Column("tinyint", { name: "is_guest", width: 1, default: () => "'0'" })
  isGuest: boolean;

  @Column("double", {
    name: "flash_admin_discount_amount",
    precision: 24,
    scale: 3,
    default: () => "'0.000'",
  })
  flashAdminDiscountAmount: number;

  @Column("double", {
    name: "flash_store_discount_amount",
    precision: 24,
    scale: 3,
    default: () => "'0.000'",
  })
  flashStoreDiscountAmount: number;

  @Column("bigint", { name: "cash_back_id", nullable: true, unsigned: true })
  cashBackId: string | null;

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

  @ManyToOne(() => Modules, (modules) => modules.orders, {
    onDelete: "NO ACTION",
    onUpdate: "NO ACTION",
  })
  @JoinColumn([{ name: "module_id", referencedColumnName: "id" }])
  module: Modules;
}
