import {
  Column,
  Entity,
  Index,
  JoinColumn,
  ManyToOne,
  PrimaryGeneratedColumn,
} from "typeorm";
import { Modules } from "./Modules";

@Index("items_module_id_foreign", ["moduleId"], {})
@Entity("items", { schema: "sindbad_db" })
export class Items {
  @PrimaryGeneratedColumn({ type: "bigint", name: "id", unsigned: true })
  id: string;

  @Column("varchar", { name: "name", nullable: true, length: 255 })
  name: string | null;

  @Column("text", { name: "description", nullable: true })
  description: string | null;

  @Column("varchar", { name: "image", nullable: true, length: 30 })
  image: string | null;

  @Column("bigint", { name: "category_id", nullable: true, unsigned: true })
  categoryId: string | null;

  @Column("varchar", { name: "category_ids", nullable: true, length: 255 })
  categoryIds: string | null;

  @Column("text", { name: "variations", nullable: true })
  variations: string | null;

  @Column("varchar", { name: "add_ons", nullable: true, length: 255 })
  addOns: string | null;

  @Column("varchar", { name: "attributes", nullable: true, length: 255 })
  attributes: string | null;

  @Column("text", { name: "choice_options", nullable: true })
  choiceOptions: string | null;

  @Column("decimal", {
    name: "price",
    precision: 24,
    scale: 2,
    default: () => "'0.00'",
  })
  price: string;

  @Column("decimal", {
    name: "tax",
    precision: 24,
    scale: 2,
    default: () => "'0.00'",
  })
  tax: string;

  @Column("varchar", {
    name: "tax_type",
    length: 20,
    default: () => "'percent'",
  })
  taxType: string;

  @Column("decimal", {
    name: "discount",
    precision: 24,
    scale: 2,
    default: () => "'0.00'",
  })
  discount: string;

  @Column("varchar", {
    name: "discount_type",
    length: 20,
    default: () => "'percent'",
  })
  discountType: string;

  @Column("time", { name: "available_time_starts", nullable: true })
  availableTimeStarts: string | null;

  @Column("time", { name: "available_time_ends", nullable: true })
  availableTimeEnds: string | null;

  @Column("tinyint", { name: "veg", width: 1, default: () => "'0'" })
  veg: boolean;

  @Column("tinyint", { name: "status", width: 1, default: () => "'1'" })
  status: boolean;

  @Column("bigint", { name: "store_id", unsigned: true })
  storeId: string;

  @Column("timestamp", { name: "created_at", nullable: true })
  createdAt: Date | null;

  @Column("timestamp", { name: "updated_at", nullable: true })
  updatedAt: Date | null;

  @Column("int", { name: "order_count", default: () => "'0'" })
  orderCount: number;

  @Column("double", {
    name: "avg_rating",
    precision: 16,
    scale: 14,
    default: () => "'0.00000000000000'",
  })
  avgRating: number;

  @Column("int", { name: "rating_count", default: () => "'0'" })
  ratingCount: number;

  @Column("varchar", { name: "rating", nullable: true, length: 255 })
  rating: string | null;

  @Column("bigint", { name: "module_id", unsigned: true })
  moduleId: string;

  @Column("int", { name: "stock", nullable: true, default: () => "'0'" })
  stock: number | null;

  @Column("bigint", { name: "unit_id", nullable: true, unsigned: true })
  unitId: string | null;

  @Column("longtext", { name: "images", nullable: true })
  images: string | null;

  @Column("text", { name: "food_variations", nullable: true })
  foodVariations: string | null;

  @Column("varchar", { name: "slug", nullable: true, length: 255 })
  slug: string | null;

  @Column("tinyint", { name: "recommended", width: 1, default: () => "'0'" })
  recommended: boolean;

  @Column("tinyint", { name: "organic", width: 1, default: () => "'0'" })
  organic: boolean;

  @Column("int", { name: "maximum_cart_quantity", nullable: true })
  maximumCartQuantity: number | null;

  @Column("tinyint", { name: "is_approved", width: 1, default: () => "'1'" })
  isApproved: boolean;

  @Column("tinyint", { name: "is_halal", width: 1, default: () => "'0'" })
  isHalal: boolean;

  @ManyToOne(() => Modules, (modules) => modules.items, {
    onDelete: "NO ACTION",
    onUpdate: "NO ACTION",
  })
  @JoinColumn([{ name: "module_id", referencedColumnName: "id" }])
  module: Modules;
}
