import { Column, Entity, PrimaryGeneratedColumn } from "typeorm";

@Entity("tags", { schema: "sindbad_db" })
export class Tags {
  @PrimaryGeneratedColumn({ type: "bigint", name: "id", unsigned: true })
  id: string;

  @Column("varchar", { name: "tag", length: 255 })
  tag: string;

  @Column("timestamp", { name: "created_at", nullable: true })
  createdAt: Date | null;

  @Column("timestamp", { name: "updated_at", nullable: true })
  updatedAt: Date | null;
}
