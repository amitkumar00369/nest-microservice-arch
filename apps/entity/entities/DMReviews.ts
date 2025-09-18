import { Column, Entity, PrimaryGeneratedColumn } from "typeorm";

@Entity("d_m_reviews", { schema: "sindbad_db" })
export class DMReviews {
  @PrimaryGeneratedColumn({ type: "bigint", name: "id", unsigned: true })
  id: string;

  @Column("bigint", { name: "delivery_man_id", unsigned: true })
  deliveryManId: string;

  @Column("bigint", { name: "user_id", unsigned: true })
  userId: string;

  @Column("bigint", { name: "order_id", unsigned: true })
  orderId: string;

  @Column("mediumtext", { name: "comment", nullable: true })
  comment: string | null;

  @Column("varchar", { name: "attachment", nullable: true, length: 255 })
  attachment: string | null;

  @Column("int", { name: "rating", default: () => "'0'" })
  rating: number;

  @Column("timestamp", { name: "created_at", nullable: true })
  createdAt: Date | null;

  @Column("timestamp", { name: "updated_at", nullable: true })
  updatedAt: Date | null;

  @Column("tinyint", {
    name: "status",
    nullable: true,
    width: 1,
    default: () => "'1'",
  })
  status: boolean | null;
}
