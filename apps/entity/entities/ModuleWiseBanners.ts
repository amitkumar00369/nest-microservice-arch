import { Column, Entity, PrimaryGeneratedColumn } from "typeorm";

@Entity("module_wise_banners", { schema: "sindbad_db" })
export class ModuleWiseBanners {
  @PrimaryGeneratedColumn({ type: "bigint", name: "id", unsigned: true })
  id: string;

  @Column("bigint", { name: "module_id", unsigned: true })
  moduleId: string;

  @Column("varchar", { name: "key", nullable: true, length: 255 })
  key: string | null;

  @Column("text", { name: "value", nullable: true })
  value: string | null;

  @Column("varchar", { name: "type", nullable: true, length: 255 })
  type: string | null;

  @Column("tinyint", { name: "status", width: 1, default: () => "'1'" })
  status: boolean;

  @Column("timestamp", { name: "created_at", nullable: true })
  createdAt: Date | null;

  @Column("timestamp", { name: "updated_at", nullable: true })
  updatedAt: Date | null;
}
