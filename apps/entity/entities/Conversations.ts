import { Column, Entity, PrimaryGeneratedColumn } from "typeorm";

@Entity("conversations", { schema: "sindbad_db" })
export class Conversations {
  @PrimaryGeneratedColumn({ type: "bigint", name: "id", unsigned: true })
  id: string;

  @Column("bigint", { name: "sender_id", unsigned: true })
  senderId: string;

  @Column("varchar", { name: "sender_type", length: 255 })
  senderType: string;

  @Column("bigint", { name: "receiver_id", unsigned: true })
  receiverId: string;

  @Column("varchar", { name: "receiver_type", length: 255 })
  receiverType: string;

  @Column("bigint", { name: "last_message_id", nullable: true, unsigned: true })
  lastMessageId: string | null;

  @Column("timestamp", { name: "last_message_time", nullable: true })
  lastMessageTime: Date | null;

  @Column("int", { name: "unread_message_count", default: () => "'0'" })
  unreadMessageCount: number;

  @Column("timestamp", { name: "created_at", nullable: true })
  createdAt: Date | null;

  @Column("timestamp", { name: "updated_at", nullable: true })
  updatedAt: Date | null;
}
