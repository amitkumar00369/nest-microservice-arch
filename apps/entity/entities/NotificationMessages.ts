import { Column, Entity, PrimaryGeneratedColumn } from "typeorm";

@Entity("notification_messages", { schema: "sindbad_db" })
export class NotificationMessages {
  @PrimaryGeneratedColumn({ type: "bigint", name: "id", unsigned: true })
  id: string;

  @Column("varchar", { name: "module_type", nullable: true, length: 255 })
  moduleType: string | null;

  @Column("varchar", { name: "key", nullable: true, length: 255 })
  key: string | null;

  @Column("text", { name: "message", nullable: true })
  message: string | null;

  @Column("tinyint", { name: "status", width: 1, default: () => "'1'" })
  status: boolean;

  @Column("timestamp", { name: "created_at", nullable: true })
  createdAt: Date | null;

  @Column("timestamp", { name: "updated_at", nullable: true })
  updatedAt: Date | null;
}
