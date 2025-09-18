import { Column, Entity, PrimaryGeneratedColumn } from "typeorm";

@Entity("module_types", { schema: "sindbad_db" })
export class ModuleTypes {
  @PrimaryGeneratedColumn({ type: "bigint", name: "id", unsigned: true })
  id: string;

  @Column("varchar", { name: "type", nullable: true, length: 191 })
  type: string | null;

  @Column("text", { name: "description", nullable: true })
  description: string | null;

  @Column("timestamp", { name: "created_at", nullable: true })
  createdAt: Date | null;

  @Column("timestamp", { name: "updated_at", nullable: true })
  updatedAt: Date | null;
}
