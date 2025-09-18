import { Column, Entity, PrimaryGeneratedColumn } from "typeorm";

@Entity("store_subscriptions", { schema: "sindbad_db" })
export class StoreSubscriptions {
  @PrimaryGeneratedColumn({ type: "bigint", name: "id", unsigned: true })
  id: string;

  @Column("bigint", { name: "package_id", unsigned: true })
  packageId: string;

  @Column("bigint", { name: "store_id", unsigned: true })
  storeId: string;

  @Column("date", { name: "expiry_date" })
  expiryDate: string;

  @Column("int", { name: "validity", default: () => "'0'" })
  validity: number;

  @Column("varchar", { name: "max_order", length: 255 })
  maxOrder: string;

  @Column("varchar", { name: "max_product", length: 255 })
  maxProduct: string;

  @Column("tinyint", { name: "pos", width: 1, default: () => "'0'" })
  pos: boolean;

  @Column("tinyint", { name: "mobile_app", width: 1, default: () => "'0'" })
  mobileApp: boolean;

  @Column("tinyint", { name: "chat", width: 1, default: () => "'0'" })
  chat: boolean;

  @Column("tinyint", { name: "review", width: 1, default: () => "'0'" })
  review: boolean;

  @Column("tinyint", { name: "self_delivery", width: 1, default: () => "'0'" })
  selfDelivery: boolean;

  @Column("tinyint", { name: "status", width: 1, default: () => "'1'" })
  status: boolean;

  @Column("tinyint", { name: "is_trial", width: 1, default: () => "'0'" })
  isTrial: boolean;

  @Column("tinyint", { name: "total_package_renewed", default: () => "'0'" })
  totalPackageRenewed: number;

  @Column("datetime", { name: "renewed_at", nullable: true })
  renewedAt: Date | null;

  @Column("tinyint", { name: "is_canceled", width: 1, default: () => "'0'" })
  isCanceled: boolean;

  @Column("enum", {
    name: "canceled_by",
    enum: ["none", "admin", "store"],
    default: () => "'none'",
  })
  canceledBy: "none" | "admin" | "store";

  @Column("timestamp", { name: "created_at", nullable: true })
  createdAt: Date | null;

  @Column("timestamp", { name: "updated_at", nullable: true })
  updatedAt: Date | null;
}
