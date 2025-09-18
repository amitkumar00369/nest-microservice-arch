import { Column, Entity, PrimaryGeneratedColumn } from "typeorm";

@Entity("order_details", { schema: "sindbad_db" })
export class OrderDetails {
  @PrimaryGeneratedColumn({ type: "bigint", name: "id", unsigned: true })
  id: string;

  @Column("bigint", { name: "item_id", nullable: true, unsigned: true })
  itemId: string | null;

  @Column("bigint", { name: "order_id", nullable: true, unsigned: true })
  orderId: string | null;

  @Column("decimal", {
    name: "price",
    precision: 24,
    scale: 2,
    default: () => "'0.00'",
  })
  price: string;

  @Column("text", { name: "item_details", nullable: true })
  itemDetails: string | null;

  @Column("text", { name: "variation", nullable: true })
  variation: string | null;

  @Column("text", { name: "add_ons", nullable: true })
  addOns: string | null;

  @Column("decimal", {
    name: "discount_on_item",
    nullable: true,
    precision: 24,
    scale: 2,
  })
  discountOnItem: string | null;

  @Column("varchar", {
    name: "discount_type",
    length: 20,
    default: () => "'amount'",
  })
  discountType: string;

  @Column("int", { name: "quantity", default: () => "'1'" })
  quantity: number;

  @Column("decimal", {
    name: "tax_amount",
    precision: 24,
    scale: 2,
    default: () => "'1.00'",
  })
  taxAmount: string;

  @Column("varchar", { name: "variant", nullable: true, length: 255 })
  variant: string | null;

  @Column("timestamp", { name: "created_at", nullable: true })
  createdAt: Date | null;

  @Column("timestamp", { name: "updated_at", nullable: true })
  updatedAt: Date | null;

  @Column("bigint", {
    name: "item_campaign_id",
    nullable: true,
    unsigned: true,
  })
  itemCampaignId: string | null;

  @Column("decimal", {
    name: "total_add_on_price",
    precision: 24,
    scale: 2,
    default: () => "'0.00'",
  })
  totalAddOnPrice: string;
}
