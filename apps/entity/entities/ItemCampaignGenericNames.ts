import { Column, Entity, PrimaryGeneratedColumn } from "typeorm";

@Entity("item_campaign_generic_names", { schema: "sindbad_db" })
export class ItemCampaignGenericNames {
  @PrimaryGeneratedColumn({ type: "bigint", name: "id", unsigned: true })
  id: string;

  @Column("bigint", { name: "item_campaign_id", unsigned: true })
  itemCampaignId: string;

  @Column("bigint", { name: "generic_name_id", unsigned: true })
  genericNameId: string;
}
