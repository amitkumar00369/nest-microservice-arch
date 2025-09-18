import { Column, Entity, PrimaryGeneratedColumn } from "typeorm";

@Entity("messages", { schema: "sindbad_db" })
export class Messages {
  @PrimaryGeneratedColumn({ type: "bigint", name: "id", unsigned: true })
  id: string;

  @Column("bigint", { name: "conversation_id", nullable: true, unsigned: true })
  conversationId: string | null;

  @Column("bigint", { name: "sender_id", nullable: true, unsigned: true })
  senderId: string | null;

  @Column("text", { name: "message", nullable: true })
  message: string | null;

  @Column("text", { name: "file", nullable: true })
  file: string | null;

  @Column("tinyint", { name: "is_seen", width: 1, default: () => "'0'" })
  isSeen: boolean;

  @Column("timestamp", { name: "created_at", nullable: true })
  createdAt: Date | null;

  @Column("timestamp", { name: "updated_at", nullable: true })
  updatedAt: Date | null;

  @Column("bigint", { name: "order_id", nullable: true, unsigned: true })
  orderId: string | null;
}
