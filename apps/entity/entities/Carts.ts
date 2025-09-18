import { Column, Entity, PrimaryGeneratedColumn } from "typeorm";

@Entity("carts", { schema: "sindbad_db" })
export class Carts {
  @PrimaryGeneratedColumn({ type: "bigint", name: "id", unsigned: true })
  id: string;

  @Column("bigint", { name: "user_id", unsigned: true })
  userId: string;

  @Column("bigint", { name: "module_id", unsigned: true })
  moduleId: string;

  @Column("bigint", { name: "item_id", unsigned: true })
  itemId: string;

  @Column("tinyint", { name: "is_guest", width: 1, default: () => "'0'" })
  isGuest: boolean;

  @Column("text", { name: "add_on_ids", nullable: true })
  addOnIds: string | null;

  @Column("text", { name: "add_on_qtys", nullable: true })
  addOnQtys: string | null;

  @Column("varchar", { name: "item_type", length: 255 })
  itemType: string;

  @Column("double", { name: "price", precision: 24, scale: 3 })
  price: number;

  @Column("int", { name: "quantity" })
  quantity: number;

  @Column("text", { name: "variation", nullable: true })
  variation: string | null;

  @Column("timestamp", { name: "created_at", nullable: true })
  createdAt: Date | null;

  @Column("timestamp", { name: "updated_at", nullable: true })
  updatedAt: Date | null;
}
