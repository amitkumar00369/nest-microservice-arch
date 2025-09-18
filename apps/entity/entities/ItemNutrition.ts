import { Column, Entity, PrimaryGeneratedColumn } from "typeorm";

@Entity("item_nutrition", { schema: "sindbad_db" })
export class ItemNutrition {
  @PrimaryGeneratedColumn({ type: "bigint", name: "id", unsigned: true })
  id: string;

  @Column("bigint", { name: "item_id", unsigned: true })
  itemId: string;

  @Column("bigint", { name: "nutrition_id", unsigned: true })
  nutritionId: string;
}
