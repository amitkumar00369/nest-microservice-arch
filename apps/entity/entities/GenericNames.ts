import { Column, Entity, PrimaryGeneratedColumn } from "typeorm";

@Entity("generic_names", { schema: "sindbad_db" })
export class GenericNames {
  @PrimaryGeneratedColumn({ type: "bigint", name: "id", unsigned: true })
  id: string;

  @Column("varchar", { name: "generic_name", length: 255 })
  genericName: string;

  @Column("timestamp", { name: "created_at", nullable: true })
  createdAt: Date | null;

  @Column("timestamp", { name: "updated_at", nullable: true })
  updatedAt: Date | null;
}
