import {
  Column,
  Entity,
  Index,
  JoinColumn,
  ManyToOne,
  PrimaryGeneratedColumn,
} from "typeorm";
import { Modules } from "./Modules";

@Index("restaurants_phone_unique", ["phone"], { unique: true })
@Index("stores_module_id_foreign", ["moduleId"], {})
@Entity("stores", { schema: "sindbad_db" })
export class Stores {
  @PrimaryGeneratedColumn({ type: "bigint", name: "id", unsigned: true })
  id: string;

  @Column("varchar", { name: "name", length: 255 })
  name: string;

  @Column("varchar", { name: "phone", unique: true, length: 20 })
  phone: string;

  @Column("varchar", { name: "email", nullable: true, length: 100 })
  email: string | null;

  @Column("varchar", { name: "logo", nullable: true, length: 255 })
  logo: string | null;

  @Column("varchar", { name: "latitude", nullable: true, length: 255 })
  latitude: string | null;

  @Column("varchar", { name: "longitude", nullable: true, length: 255 })
  longitude: string | null;

  @Column("text", { name: "address", nullable: true })
  address: string | null;

  @Column("text", { name: "footer_text", nullable: true })
  footerText: string | null;

  @Column("decimal", {
    name: "minimum_order",
    precision: 24,
    scale: 2,
    default: () => "'0.00'",
  })
  minimumOrder: string;

  @Column("decimal", {
    name: "comission",
    nullable: true,
    precision: 24,
    scale: 2,
  })
  comission: string | null;

  @Column("tinyint", { name: "schedule_order", width: 1, default: () => "'0'" })
  scheduleOrder: boolean;

  @Column("tinyint", { name: "status", width: 1, default: () => "'1'" })
  status: boolean;

  @Column("bigint", { name: "vendor_id", unsigned: true })
  vendorId: string;

  @Column("timestamp", { name: "created_at", nullable: true })
  createdAt: Date | null;

  @Column("timestamp", { name: "updated_at", nullable: true })
  updatedAt: Date | null;

  @Column("tinyint", { name: "free_delivery", width: 1, default: () => "'0'" })
  freeDelivery: boolean;

  @Column("varchar", { name: "rating", nullable: true, length: 255 })
  rating: string | null;

  @Column("varchar", { name: "cover_photo", nullable: true, length: 255 })
  coverPhoto: string | null;

  @Column("tinyint", { name: "delivery", width: 1, default: () => "'1'" })
  delivery: boolean;

  @Column("tinyint", { name: "take_away", width: 1, default: () => "'1'" })
  takeAway: boolean;

  @Column("tinyint", { name: "item_section", width: 1, default: () => "'1'" })
  itemSection: boolean;

  @Column("decimal", {
    name: "tax",
    precision: 24,
    scale: 2,
    default: () => "'0.00'",
  })
  tax: string;

  @Column("bigint", { name: "zone_id", nullable: true, unsigned: true })
  zoneId: string | null;

  @Column("tinyint", {
    name: "reviews_section",
    width: 1,
    default: () => "'1'",
  })
  reviewsSection: boolean;

  @Column("tinyint", { name: "active", width: 1, default: () => "'1'" })
  active: boolean;

  @Column("varchar", { name: "off_day", length: 191, default: () => "' '" })
  offDay: string;

  @Column("varchar", { name: "gst", nullable: true, length: 191 })
  gst: string | null;

  @Column("tinyint", {
    name: "self_delivery_system",
    width: 1,
    default: () => "'0'",
  })
  selfDeliverySystem: boolean;

  @Column("tinyint", { name: "pos_system", width: 1, default: () => "'0'" })
  posSystem: boolean;

  @Column("decimal", {
    name: "minimum_shipping_charge",
    precision: 24,
    scale: 2,
    default: () => "'0.00'",
  })
  minimumShippingCharge: string;

  @Column("varchar", {
    name: "delivery_time",
    nullable: true,
    length: 100,
    default: () => "'30-40'",
  })
  deliveryTime: string | null;

  @Column("tinyint", { name: "veg", width: 1, default: () => "'1'" })
  veg: boolean;

  @Column("tinyint", { name: "non_veg", width: 1, default: () => "'1'" })
  nonVeg: boolean;

  @Column("int", { name: "order_count", unsigned: true, default: () => "'0'" })
  orderCount: number;

  @Column("int", { name: "total_order", unsigned: true, default: () => "'0'" })
  totalOrder: number;

  @Column("bigint", { name: "module_id", unsigned: true })
  moduleId: string;

  @Column("int", {
    name: "order_place_to_schedule_interval",
    nullable: true,
    default: () => "'0'",
  })
  orderPlaceToScheduleInterval: number | null;

  @Column("tinyint", { name: "featured", width: 1, default: () => "'0'" })
  featured: boolean;

  @Column("double", {
    name: "per_km_shipping_charge",
    unsigned: true,
    precision: 16,
    scale: 3,
    default: () => "'0.000'",
  })
  perKmShippingCharge: number;

  @Column("tinyint", {
    name: "prescription_order",
    width: 1,
    default: () => "'0'",
  })
  prescriptionOrder: boolean;

  @Column("varchar", { name: "slug", nullable: true, length: 255 })
  slug: string | null;

  @Column("double", {
    name: "maximum_shipping_charge",
    nullable: true,
    precision: 23,
    scale: 3,
  })
  maximumShippingCharge: number | null;

  @Column("tinyint", { name: "cutlery", width: 1, default: () => "'0'" })
  cutlery: boolean;

  @Column("varchar", { name: "meta_title", nullable: true, length: 100 })
  metaTitle: string | null;

  @Column("text", { name: "meta_description", nullable: true })
  metaDescription: string | null;

  @Column("varchar", { name: "meta_image", nullable: true, length: 100 })
  metaImage: string | null;

  @Column("tinyint", { name: "announcement", width: 1, default: () => "'0'" })
  announcement: boolean;

  @Column("varchar", {
    name: "announcement_message",
    nullable: true,
    length: 255,
  })
  announcementMessage: string | null;

  @Column("enum", {
    name: "store_business_model",
    enum: ["none", "commission", "subscription", "unsubscribed"],
    default: () => "'commission'",
  })
  storeBusinessModel: "none" | "commission" | "subscription" | "unsubscribed";

  @Column("bigint", { name: "package_id", nullable: true, unsigned: true })
  packageId: string | null;

  @ManyToOne(() => Modules, (modules) => modules.stores, {
    onDelete: "NO ACTION",
    onUpdate: "NO ACTION",
  })
  @JoinColumn([{ name: "module_id", referencedColumnName: "id" }])
  module: Modules;
}
