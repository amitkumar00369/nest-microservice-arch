import { Column, Entity, PrimaryGeneratedColumn } from "typeorm";

@Entity("item_generic_names", { schema: "sindbad_db" })
export class ItemGenericNames {
  @PrimaryGeneratedColumn({ type: "bigint", name: "id", unsigned: true })
  id: string;

  @Column("bigint", { name: "item_id", unsigned: true })
  itemId: string;

  @Column("bigint", { name: "generic_name_id", unsigned: true })
  genericNameId: string;

  @Column("timestamp", { name: "created_at", nullable: true })
  createdAt: Date | null;

  @Column("timestamp", { name: "updated_at", nullable: true })
  updatedAt: Date | null;
}
