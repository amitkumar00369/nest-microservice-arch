import { Column, Entity, PrimaryGeneratedColumn } from "typeorm";

@Entity("module_wise_why_chooses", { schema: "sindbad_db" })
export class ModuleWiseWhyChooses {
  @PrimaryGeneratedColumn({ type: "bigint", name: "id", unsigned: true })
  id: string;

  @Column("bigint", { name: "module_id", unsigned: true })
  moduleId: string;

  @Column("varchar", { name: "title", nullable: true, length: 100 })
  title: string | null;

  @Column("varchar", { name: "short_description", nullable: true, length: 100 })
  shortDescription: string | null;

  @Column("varchar", { name: "image", nullable: true, length: 100 })
  image: string | null;

  @Column("tinyint", { name: "status", width: 1, default: () => "'1'" })
  status: boolean;

  @Column("timestamp", { name: "created_at", nullable: true })
  createdAt: Date | null;

  @Column("timestamp", { name: "updated_at", nullable: true })
  updatedAt: Date | null;
}
