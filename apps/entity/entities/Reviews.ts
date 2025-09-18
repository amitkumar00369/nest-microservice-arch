import {
  Column,
  Entity,
  Index,
  JoinColumn,
  ManyToOne,
  PrimaryGeneratedColumn,
} from "typeorm";
import { Modules } from "./Modules";

@Index("reviews_module_id_foreign", ["moduleId"], {})
@Entity("reviews", { schema: "sindbad_db" })
export class Reviews {
  @PrimaryGeneratedColumn({ type: "bigint", name: "id", unsigned: true })
  id: string;

  @Column("bigint", { name: "item_id", unsigned: true })
  itemId: string;

  @Column("bigint", { name: "user_id", unsigned: true })
  userId: string;

  @Column("mediumtext", { name: "comment", nullable: true })
  comment: string | null;

  @Column("varchar", { name: "attachment", nullable: true, length: 255 })
  attachment: string | null;

  @Column("int", { name: "rating", default: () => "'0'" })
  rating: number;

  @Column("bigint", { name: "order_id", nullable: true, unsigned: true })
  orderId: string | null;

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

  @Column("tinyint", {
    name: "status",
    nullable: true,
    width: 1,
    default: () => "'1'",
  })
  status: boolean | null;

  @Column("bigint", { name: "module_id", unsigned: true })
  moduleId: string;

  @Column("bigint", { name: "store_id", nullable: true, unsigned: true })
  storeId: string | null;

  @Column("text", { name: "reply", nullable: true })
  reply: string | null;

  @Column("varchar", { name: "review_id", nullable: true, length: 100 })
  reviewId: string | null;

  @Column("datetime", { name: "replied_at", nullable: true })
  repliedAt: Date | null;

  @ManyToOne(() => Modules, (modules) => modules.reviews, {
    onDelete: "NO ACTION",
    onUpdate: "NO ACTION",
  })
  @JoinColumn([{ name: "module_id", referencedColumnName: "id" }])
  module: Modules;
}
