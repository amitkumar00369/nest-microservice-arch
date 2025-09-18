import { Column, Entity, PrimaryGeneratedColumn } from "typeorm";

@Entity("item_tag", { schema: "sindbad_db" })
export class ItemTag {
  @PrimaryGeneratedColumn({ type: "bigint", name: "id", unsigned: true })
  id: string;

  @Column("bigint", { name: "item_id", unsigned: true })
  itemId: string;

  @Column("bigint", { name: "tag_id", unsigned: true })
  tagId: string;
}
