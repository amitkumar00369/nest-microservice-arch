import { Column, Entity } from "typeorm";

@Entity("campaign_store", { schema: "sindbad_db" })
export class CampaignStore {
  @Column("bigint", { name: "campaign_id", unsigned: true })
  campaignId: string;

  @Column("bigint", { name: "store_id", unsigned: true })
  storeId: string;

  @Column("varchar", {
    name: "campaign_status",
    nullable: true,
    length: 10,
    default: () => "'pending'",
  })
  campaignStatus: string | null;
}
