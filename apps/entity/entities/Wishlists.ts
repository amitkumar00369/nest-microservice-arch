import { Column, Entity, PrimaryGeneratedColumn } from "typeorm";

@Entity("wishlists", { schema: "sindbad_db" })
export class Wishlists {
  @PrimaryGeneratedColumn({ type: "bigint", name: "id", unsigned: true })
  id: string;

  @Column("bigint", { name: "user_id", unsigned: true })
  userId: string;

  @Column("bigint", { name: "item_id", nullable: true, unsigned: true })
  itemId: string | null;

  @Column("timestamp", { name: "created_at", nullable: true })
  createdAt: Date | null;

  @Column("timestamp", { name: "updated_at", nullable: true })
  updatedAt: Date | null;

  @Column("bigint", { name: "store_id", nullable: true, unsigned: true })
  storeId: string | null;
}
