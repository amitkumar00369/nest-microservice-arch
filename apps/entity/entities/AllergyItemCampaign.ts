import { Column, Entity, PrimaryGeneratedColumn } from "typeorm";

@Entity("allergy_item_campaign", { schema: "sindbad_db" })
export class AllergyItemCampaign {
  @PrimaryGeneratedColumn({ type: "bigint", name: "id", unsigned: true })
  id: string;

  @Column("bigint", { name: "item_campaign_id", unsigned: true })
  itemCampaignId: string;

  @Column("bigint", { name: "allergy_id", unsigned: true })
  allergyId: string;
}
