import { Column, Entity, PrimaryGeneratedColumn } from "typeorm";

@Entity("allergies", { schema: "sindbad_db" })
export class Allergies {
  @PrimaryGeneratedColumn({ type: "bigint", name: "id", unsigned: true })
  id: string;

  @Column("varchar", { name: "allergy", length: 255 })
  allergy: string;

  @Column("timestamp", { name: "created_at", nullable: true })
  createdAt: Date | null;

  @Column("timestamp", { name: "updated_at", nullable: true })
  updatedAt: Date | null;
}
