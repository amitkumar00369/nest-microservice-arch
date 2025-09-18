import { Column, Entity, PrimaryGeneratedColumn } from "typeorm";

@Entity("data_settings", { schema: "sindbad_db" })
export class DataSettings {
  @PrimaryGeneratedColumn({ type: "bigint", name: "id", unsigned: true })
  id: string;

  @Column("varchar", { name: "key", nullable: true, length: 255 })
  key: string | null;

  @Column("text", { name: "value", nullable: true })
  value: string | null;

  @Column("varchar", { name: "type", nullable: true, length: 255 })
  type: string | null;

  @Column("timestamp", { name: "created_at", nullable: true })
  createdAt: Date | null;

  @Column("timestamp", { name: "updated_at", nullable: true })
  updatedAt: Date | null;
}
