import { Column, Entity, PrimaryGeneratedColumn } from "typeorm";

@Entity("business_settings", { schema: "sindbad_db" })
export class BusinessSettings {
  @PrimaryGeneratedColumn({ type: "bigint", name: "id", unsigned: true })
  id: string;

  @Column("varchar", { name: "key", length: 255 })
  key: string;

  @Column("text", { name: "value", nullable: true })
  value: string | null;

  @Column("timestamp", { name: "created_at", nullable: true })
  createdAt: Date | null;

  @Column("timestamp", { name: "updated_at", nullable: true })
  updatedAt: Date | null;
}
