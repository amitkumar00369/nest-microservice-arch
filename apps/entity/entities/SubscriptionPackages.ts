import { Column, Entity, PrimaryGeneratedColumn } from "typeorm";

@Entity("subscription_packages", { schema: "sindbad_db" })
export class SubscriptionPackages {
  @PrimaryGeneratedColumn({ type: "bigint", name: "id", unsigned: true })
  id: string;

  @Column("varchar", { name: "package_name", length: 191 })
  packageName: string;

  @Column("double", { name: "price", precision: 24, scale: 3 })
  price: number;

  @Column("int", { name: "validity" })
  validity: number;

  @Column("varchar", {
    name: "max_order",
    length: 255,
    default: () => "'unlimited'",
  })
  maxOrder: string;

  @Column("varchar", {
    name: "max_product",
    length: 255,
    default: () => "'unlimited'",
  })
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

  @Column("tinyint", { name: "default", width: 1, default: () => "'0'" })
  default: boolean;

  @Column("varchar", { name: "colour", nullable: true, length: 50 })
  colour: string | null;

  @Column("text", { name: "text", nullable: true })
  text: string | null;

  @Column("timestamp", { name: "created_at", nullable: true })
  createdAt: Date | null;

  @Column("timestamp", { name: "updated_at", nullable: true })
  updatedAt: Date | null;
}
