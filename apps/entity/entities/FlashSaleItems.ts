import { Column, Entity, PrimaryGeneratedColumn } from "typeorm";

@Entity("flash_sale_items", { schema: "sindbad_db" })
export class FlashSaleItems {
  @PrimaryGeneratedColumn({ type: "bigint", name: "id", unsigned: true })
  id: string;

  @Column("bigint", { name: "flash_sale_id", unsigned: true })
  flashSaleId: string;

  @Column("bigint", { name: "item_id", unsigned: true })
  itemId: string;

  @Column("int", { name: "stock" })
  stock: number;

  @Column("int", { name: "sold", default: () => "'0'" })
  sold: number;

  @Column("int", { name: "available_stock" })
  availableStock: number;

  @Column("varchar", { name: "discount_type", length: 255 })
  discountType: string;

  @Column("double", {
    name: "discount",
    precision: 23,
    scale: 3,
    default: () => "'0.000'",
  })
  discount: number;

  @Column("double", {
    name: "discount_amount",
    precision: 23,
    scale: 3,
    default: () => "'0.000'",
  })
  discountAmount: number;

  @Column("double", {
    name: "price",
    precision: 23,
    scale: 3,
    default: () => "'0.000'",
  })
  price: number;

  @Column("tinyint", { name: "status", width: 1, default: () => "'1'" })
  status: boolean;

  @Column("timestamp", { name: "created_at", nullable: true })
  createdAt: Date | null;

  @Column("timestamp", { name: "updated_at", nullable: true })
  updatedAt: Date | null;
}
