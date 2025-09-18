import { Column, Entity, PrimaryGeneratedColumn } from "typeorm";

@Entity("store_configs", { schema: "sindbad_db" })
export class StoreConfigs {
  @PrimaryGeneratedColumn({ type: "bigint", name: "id", unsigned: true })
  id: string;

  @Column("bigint", { name: "store_id", unsigned: true })
  storeId: string;

  @Column("tinyint", { name: "is_recommended", width: 1, default: () => "'0'" })
  isRecommended: boolean;

  @Column("tinyint", {
    name: "is_recommended_deleted",
    width: 1,
    default: () => "'0'",
  })
  isRecommendedDeleted: boolean;

  @Column("timestamp", { name: "created_at", nullable: true })
  createdAt: Date | null;

  @Column("timestamp", { name: "updated_at", nullable: true })
  updatedAt: Date | null;

  @Column("tinyint", {
    name: "halal_tag_status",
    width: 1,
    default: () => "'0'",
  })
  halalTagStatus: boolean;

  @Column("tinyint", {
    name: "extra_packaging_status",
    width: 1,
    default: () => "'0'",
  })
  extraPackagingStatus: boolean;

  @Column("double", {
    name: "extra_packaging_amount",
    precision: 23,
    scale: 3,
    default: () => "'0.000'",
  })
  extraPackagingAmount: number;

  @Column("int", { name: "minimum_stock_for_warning", default: () => "'0'" })
  minimumStockForWarning: number;
}
