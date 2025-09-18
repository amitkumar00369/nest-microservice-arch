import { Column, Entity, PrimaryGeneratedColumn } from "typeorm";

@Entity("order_references", { schema: "sindbad_db" })
export class OrderReferences {
  @PrimaryGeneratedColumn({ type: "bigint", name: "id", unsigned: true })
  id: string;

  @Column("bigint", { name: "order_id", unsigned: true })
  orderId: string;

  @Column("tinyint", { name: "is_reviewed", width: 1, default: () => "'0'" })
  isReviewed: boolean;

  @Column("tinyint", {
    name: "is_review_canceled",
    width: 1,
    default: () => "'0'",
  })
  isReviewCanceled: boolean;

  @Column("timestamp", { name: "created_at", nullable: true })
  createdAt: Date | null;

  @Column("timestamp", { name: "updated_at", nullable: true })
  updatedAt: Date | null;
}
