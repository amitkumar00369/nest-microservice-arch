import { Column, Entity, Index, PrimaryGeneratedColumn } from "typeorm";

@Index("storages_data_id_index", ["dataId"], {})
@Index("storages_value_index", ["value"], {})
@Entity("storages", { schema: "sindbad_db" })
export class Storages {
  @PrimaryGeneratedColumn({ type: "bigint", name: "id", unsigned: true })
  id: string;

  @Column("varchar", { name: "data_type", length: 255 })
  dataType: string;

  @Column("varchar", { name: "data_id", length: 100 })
  dataId: string;

  @Column("varchar", { name: "key", nullable: true, length: 255 })
  key: string | null;

  @Column("varchar", { name: "value", length: 255 })
  value: string;

  @Column("timestamp", { name: "created_at", nullable: true })
  createdAt: Date | null;

  @Column("timestamp", { name: "updated_at", nullable: true })
  updatedAt: Date | null;
}
