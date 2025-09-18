import { Column, Entity, PrimaryGeneratedColumn } from "typeorm";

@Entity("contacts", { schema: "sindbad_db" })
export class Contacts {
  @PrimaryGeneratedColumn({ type: "bigint", name: "id", unsigned: true })
  id: string;

  @Column("varchar", { name: "name", length: 100 })
  name: string;

  @Column("varchar", { name: "email", length: 100 })
  email: string;

  @Column("text", { name: "subject" })
  subject: string;

  @Column("text", { name: "message" })
  message: string;

  @Column("tinyint", { name: "seen", default: () => "'0'" })
  seen: number;

  @Column("varchar", { name: "feedback", length: 255, default: () => "'0'" })
  feedback: string;

  @Column("longtext", { name: "reply", nullable: true })
  reply: string | null;

  @Column("timestamp", { name: "created_at", nullable: true })
  createdAt: Date | null;

  @Column("timestamp", { name: "updated_at", nullable: true })
  updatedAt: Date | null;
}
