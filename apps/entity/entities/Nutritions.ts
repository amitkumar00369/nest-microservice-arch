import { Column, Entity, PrimaryGeneratedColumn } from "typeorm";

@Entity("nutritions", { schema: "sindbad_db" })
export class Nutritions {
  @PrimaryGeneratedColumn({ type: "bigint", name: "id", unsigned: true })
  id: string;

  @Column("varchar", { name: "nutrition", length: 255 })
  nutrition: string;

  @Column("timestamp", { name: "created_at", nullable: true })
  createdAt: Date | null;

  @Column("timestamp", { name: "updated_at", nullable: true })
  updatedAt: Date | null;
}
