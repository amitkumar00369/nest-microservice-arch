import {
  Column,
  Entity,
  Index,
  JoinColumn,
  ManyToOne,
  PrimaryGeneratedColumn,
} from "typeorm";
import { Modules } from "./Modules";

@Index("item_campaigns_module_id_foreign", ["moduleId"], {})
@Entity("item_campaigns", { schema: "sindbad_db" })
export class ItemCampaigns {
  @PrimaryGeneratedColumn({ type: "bigint", name: "id", unsigned: true })
  id: string;

  @Column("varchar", { name: "title", nullable: true, length: 191 })
  title: string | null;

  @Column("varchar", { name: "image", nullable: true, length: 100 })
  image: string | null;

  @Column("text", { name: "description", nullable: true })
  description: string | null;

  @Column("tinyint", { name: "status", width: 1, default: () => "'1'" })
  status: boolean;

  @Column("bigint", { name: "admin_id", unsigned: true })
  adminId: string;

  @Column("date", { name: "start_date", nullable: true })
  startDate: string | null;

  @Column("date", { name: "end_date", nullable: true })
  endDate: string | null;

  @Column("time", { name: "start_time", nullable: true })
  startTime: string | null;

  @Column("time", { name: "end_time", nullable: true })
  endTime: string | null;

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

  @Column("bigint", { name: "store_id", unsigned: true })
  storeId: string;

  @Column("timestamp", { name: "created_at", nullable: true })
  createdAt: Date | null;

  @Column("timestamp", { name: "updated_at", nullable: true })
  updatedAt: Date | null;

  @Column("tinyint", { name: "veg", width: 1, default: () => "'0'" })
  veg: boolean;

  @Column("bigint", { name: "module_id", unsigned: true })
  moduleId: string;

  @Column("int", { name: "stock", nullable: true, default: () => "'0'" })
  stock: number | null;

  @Column("bigint", { name: "unit_id", nullable: true, unsigned: true })
  unitId: string | null;

  @Column("text", { name: "food_variations", nullable: true })
  foodVariations: string | null;

  @Column("varchar", { name: "slug", nullable: true, length: 255 })
  slug: string | null;

  @Column("int", { name: "maximum_cart_quantity", nullable: true })
  maximumCartQuantity: number | null;

  @ManyToOne(() => Modules, (modules) => modules.itemCampaigns, {
    onDelete: "NO ACTION",
    onUpdate: "NO ACTION",
  })
  @JoinColumn([{ name: "module_id", referencedColumnName: "id" }])
  module: Modules;
}
