import { Column, Entity, PrimaryGeneratedColumn } from "typeorm";

@Entity("allergy_item", { schema: "sindbad_db" })
export class AllergyItem {
  @PrimaryGeneratedColumn({ type: "bigint", name: "id", unsigned: true })
  id: string;

  @Column("bigint", { name: "item_id", unsigned: true })
  itemId: string;

  @Column("bigint", { name: "allergy_id", unsigned: true })
  allergyId: string;
}
