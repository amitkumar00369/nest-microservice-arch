import { Column, Entity, PrimaryGeneratedColumn } from "typeorm";

@Entity("wallet_bonuses", { schema: "sindbad_db" })
export class WalletBonuses {
  @PrimaryGeneratedColumn({ type: "bigint", name: "id", unsigned: true })
  id: string;

  @Column("varchar", { name: "title", length: 255 })
  title: string;

  @Column("text", { name: "description", nullable: true })
  description: string | null;

  @Column("varchar", { name: "bonus_type", length: 255 })
  bonusType: string;

  @Column("double", {
    name: "bonus_amount",
    precision: 23,
    scale: 3,
    default: () => "'0.000'",
  })
  bonusAmount: number;

  @Column("double", {
    name: "minimum_add_amount",
    precision: 23,
    scale: 3,
    default: () => "'0.000'",
  })
  minimumAddAmount: number;

  @Column("double", {
    name: "maximum_bonus_amount",
    precision: 23,
    scale: 3,
    default: () => "'0.000'",
  })
  maximumBonusAmount: number;

  @Column("date", { name: "start_date", nullable: true })
  startDate: string | null;

  @Column("date", { name: "end_date", nullable: true })
  endDate: string | null;

  @Column("tinyint", { name: "status", width: 1, default: () => "'1'" })
  status: boolean;

  @Column("timestamp", { name: "created_at", nullable: true })
  createdAt: Date | null;

  @Column("timestamp", { name: "updated_at", nullable: true })
  updatedAt: Date | null;
}
