import { Column, Entity, PrimaryGeneratedColumn } from "typeorm";

@Entity("ecommerce_item_details", { schema: "sindbad_db" })
export class EcommerceItemDetails {
  @PrimaryGeneratedColumn({ type: "bigint", name: "id", unsigned: true })
  id: string;

  @Column("bigint", { name: "item_id", nullable: true, unsigned: true })
  itemId: string | null;

  @Column("bigint", { name: "brand_id", nullable: true, unsigned: true })
  brandId: string | null;

  @Column("timestamp", { name: "created_at", nullable: true })
  createdAt: Date | null;

  @Column("timestamp", { name: "updated_at", nullable: true })
  updatedAt: Date | null;
}
