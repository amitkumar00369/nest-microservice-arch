import { Column, Entity, PrimaryGeneratedColumn } from "typeorm";

@Entity("units", { schema: "sindbad_db" })
export class Units {
  @PrimaryGeneratedColumn({ type: "bigint", name: "id", unsigned: true })
  id: string;

  @Column("varchar", { name: "unit", length: 191 })
  unit: string;

  @Column("timestamp", { name: "created_at", nullable: true })
  createdAt: Date | null;

  @Column("timestamp", { name: "updated_at", nullable: true })
  updatedAt: Date | null;
}
