import { Column, Entity, Index, PrimaryGeneratedColumn } from "typeorm";

@Index("newsletters_email_unique", ["email"], { unique: true })
@Entity("newsletters", { schema: "sindbad_db" })
export class Newsletters {
  @PrimaryGeneratedColumn({ type: "bigint", name: "id", unsigned: true })
  id: string;

  @Column("varchar", {
    name: "email",
    unique: true,
    comment: "Subscribers email",
    length: 255,
  })
  email: string;

  @Column("timestamp", { name: "created_at", nullable: true })
  createdAt: Date | null;

  @Column("timestamp", { name: "updated_at", nullable: true })
  updatedAt: Date | null;
}
