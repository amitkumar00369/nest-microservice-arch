import { Column, Entity, PrimaryGeneratedColumn } from "typeorm";

@Entity("priority_lists", { schema: "sindbad_db" })
export class PriorityLists {
  @PrimaryGeneratedColumn({ type: "bigint", name: "id", unsigned: true })
  id: string;

  @Column("varchar", { name: "name", length: 255 })
  name: string;

  @Column("varchar", { name: "value", length: 255 })
  value: string;

  @Column("varchar", { name: "type", length: 255 })
  type: string;

  @Column("timestamp", { name: "created_at", nullable: true })
  createdAt: Date | null;

  @Column("timestamp", { name: "updated_at", nullable: true })
  updatedAt: Date | null;
}
