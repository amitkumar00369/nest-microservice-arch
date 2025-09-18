import { Column, Entity, PrimaryGeneratedColumn } from "typeorm";

@Entity("automated_messages", { schema: "sindbad_db" })
export class AutomatedMessages {
  @PrimaryGeneratedColumn({ type: "bigint", name: "id", unsigned: true })
  id: string;

  @Column("varchar", { name: "message", nullable: true, length: 255 })
  message: string | null;

  @Column("tinyint", { name: "status", width: 1, default: () => "'1'" })
  status: boolean;

  @Column("timestamp", { name: "created_at", nullable: true })
  createdAt: Date | null;

  @Column("timestamp", { name: "updated_at", nullable: true })
  updatedAt: Date | null;
}
