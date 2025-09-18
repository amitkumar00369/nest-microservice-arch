import { Column, Entity, PrimaryGeneratedColumn } from "typeorm";

@Entity("item_campaign_nutrition", { schema: "sindbad_db" })
export class ItemCampaignNutrition {
  @PrimaryGeneratedColumn({ type: "bigint", name: "id", unsigned: true })
  id: string;

  @Column("bigint", { name: "item_campaign_id", unsigned: true })
  itemCampaignId: string;

  @Column("bigint", { name: "nutrition_id", unsigned: true })
  nutritionId: string;
}
