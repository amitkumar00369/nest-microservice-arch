import { Column, Entity, OneToMany, PrimaryGeneratedColumn } from "typeorm";
import { Banners } from "./Banners";
import { Campaigns } from "./Campaigns";
import { Categories } from "./Categories";
import { Coupons } from "./Coupons";
import { ItemCampaigns } from "./ItemCampaigns";
import { Items } from "./Items";
import { OrderTransactions } from "./OrderTransactions";
import { Orders } from "./Orders";
import { ParcelCategories } from "./ParcelCategories";
import { Reviews } from "./Reviews";
import { Stores } from "./Stores";

@Entity("modules", { schema: "sindbad_db" })
export class Modules {
  @PrimaryGeneratedColumn({ type: "bigint", name: "id", unsigned: true })
  id: string;

  @Column("varchar", { name: "module_name", length: 191 })
  moduleName: string;

  @Column("varchar", { name: "module_type", length: 191 })
  moduleType: string;

  @Column("varchar", { name: "thumbnail", nullable: true, length: 255 })
  thumbnail: string | null;

  @Column("tinyint", { name: "status", width: 1, default: () => "'1'" })
  status: boolean;

  @Column("int", { name: "stores_count", default: () => "'0'" })
  storesCount: number;

  @Column("timestamp", { name: "created_at", nullable: true })
  createdAt: Date | null;

  @Column("timestamp", { name: "updated_at", nullable: true })
  updatedAt: Date | null;

  @Column("varchar", { name: "icon", nullable: true, length: 191 })
  icon: string | null;

  @Column("int", { name: "theme_id", default: () => "'1'" })
  themeId: number;

  @Column("text", { name: "description", nullable: true })
  description: string | null;

  @Column("tinyint", {
    name: "all_zone_service",
    width: 1,
    default: () => "'0'",
  })
  allZoneService: boolean;

  @OneToMany(() => Banners, (banners) => banners.module)
  banners: Banners[];

  @OneToMany(() => Campaigns, (campaigns) => campaigns.module)
  campaigns: Campaigns[];

  @OneToMany(() => Categories, (categories) => categories.module)
  categories: Categories[];

  @OneToMany(() => Coupons, (coupons) => coupons.module)
  coupons: Coupons[];

  @OneToMany(() => ItemCampaigns, (itemCampaigns) => itemCampaigns.module)
  itemCampaigns: ItemCampaigns[];

  @OneToMany(() => Items, (items) => items.module)
  items: Items[];

  @OneToMany(
    () => OrderTransactions,
    (orderTransactions) => orderTransactions.module
  )
  orderTransactions: OrderTransactions[];

  @OneToMany(() => Orders, (orders) => orders.module)
  orders: Orders[];

  @OneToMany(
    () => ParcelCategories,
    (parcelCategories) => parcelCategories.module
  )
  parcelCategories: ParcelCategories[];

  @OneToMany(() => Reviews, (reviews) => reviews.module)
  reviews: Reviews[];

  @OneToMany(() => Stores, (stores) => stores.module)
  stores: Stores[];
}
