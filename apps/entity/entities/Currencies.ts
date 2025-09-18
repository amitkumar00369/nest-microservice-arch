import { Column, Entity, PrimaryGeneratedColumn } from "typeorm";

@Entity("currencies", { schema: "sindbad_db" })
export class Currencies {
  @PrimaryGeneratedColumn({ type: "bigint", name: "id", unsigned: true })
  id: string;

  @Column("varchar", { name: "country", nullable: true, length: 255 })
  country: string | null;

  @Column("varchar", { name: "currency_code", nullable: true, length: 255 })
  currencyCode: string | null;

  @Column("varchar", { name: "currency_symbol", nullable: true, length: 255 })
  currencySymbol: string | null;

  @Column("decimal", {
    name: "exchange_rate",
    nullable: true,
    precision: 8,
    scale: 2,
  })
  exchangeRate: string | null;

  @Column("timestamp", { name: "created_at", nullable: true })
  createdAt: Date | null;

  @Column("timestamp", { name: "updated_at", nullable: true })
  updatedAt: Date | null;
}
