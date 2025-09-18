import { Column, Entity, PrimaryGeneratedColumn } from "typeorm";

@Entity("temp_products", { schema: "sindbad_db" })
export class TempProducts {
  @PrimaryGeneratedColumn({ type: "bigint", name: "id", unsigned: true })
  id: string;

  @Column("varchar", { name: "name", nullable: true, length: 255 })
  name: string | null;

  @Column("text", { name: "description", nullable: true })
  description: string | null;

  @Column("varchar", { name: "image", nullable: true, length: 30 })
  image: string | null;

  @Column("longtext", { name: "images", nullable: true })
  images: string | null;

  @Column("bigint", { name: "store_id", unsigned: true })
  storeId: string;

  @Column("bigint", { name: "module_id", unsigned: true })
  moduleId: string;

  @Column("bigint", { name: "unit_id", nullable: true, unsigned: true })
  unitId: string | null;

  @Column("bigint", { name: "item_id", nullable: true, unsigned: true })
  itemId: string | null;

  @Column("bigint", { name: "category_id", nullable: true, unsigned: true })
  categoryId: string | null;

  @Column("varchar", { name: "category_ids", nullable: true, length: 255 })
  categoryIds: string | null;

  @Column("varchar", { name: "tag_ids", nullable: true, length: 255 })
  tagIds: string | null;

  @Column("varchar", { name: "slug", nullable: true, length: 255 })
  slug: string | null;

  @Column("text", { name: "variations", nullable: true })
  variations: string | null;

  @Column("text", { name: "food_variations", nullable: true })
  foodVariations: string | null;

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
    precision: 8,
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

  @Column("tinyint", { name: "veg", width: 1, default: () => "'0'" })
  veg: boolean;

  @Column("tinyint", { name: "recommended", width: 1, default: () => "'0'" })
  recommended: boolean;

  @Column("tinyint", { name: "organic", width: 1, default: () => "'0'" })
  organic: boolean;

  @Column("bigint", {
    name: "common_condition_id",
    nullable: true,
    unsigned: true,
  })
  commonConditionId: string | null;

  @Column("tinyint", { name: "basic", width: 1, default: () => "'0'" })
  basic: boolean;

  @Column("tinyint", { name: "status", width: 1, default: () => "'1'" })
  status: boolean;

  @Column("int", { name: "stock", nullable: true, default: () => "'0'" })
  stock: number | null;

  @Column("int", { name: "maximum_cart_quantity", nullable: true })
  maximumCartQuantity: number | null;

  @Column("text", { name: "note", nullable: true })
  note: string | null;

  @Column("tinyint", { name: "is_rejected", width: 1, default: () => "'0'" })
  isRejected: boolean;

  @Column("time", { name: "available_time_ends", nullable: true })
  availableTimeEnds: string | null;

  @Column("time", { name: "available_time_starts", nullable: true })
  availableTimeStarts: string | null;

  @Column("timestamp", { name: "created_at", nullable: true })
  createdAt: Date | null;

  @Column("timestamp", { name: "updated_at", nullable: true })
  updatedAt: Date | null;

  @Column("tinyint", { name: "is_halal", width: 1, default: () => "'0'" })
  isHalal: boolean;

  @Column("tinyint", { name: "brand_id", width: 1, default: () => "'0'" })
  brandId: boolean;

  @Column("tinyint", {
    name: "is_prescription_required",
    width: 1,
    default: () => "'0'",
  })
  isPrescriptionRequired: boolean;

  @Column("varchar", { name: "nutrition_ids", nullable: true, length: 255 })
  nutritionIds: string | null;

  @Column("varchar", { name: "allergy_ids", nullable: true, length: 255 })
  allergyIds: string | null;

  @Column("varchar", { name: "generic_ids", nullable: true, length: 255 })
  genericIds: string | null;
}
