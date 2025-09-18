import { Column, Entity, PrimaryGeneratedColumn } from "typeorm";

@Entity("notifications", { schema: "sindbad_db" })
export class Notifications {
  @PrimaryGeneratedColumn({ type: "bigint", name: "id", unsigned: true })
  id: string;

  @Column("varchar", { name: "title", nullable: true, length: 191 })
  title: string | null;

  @Column("text", { name: "description", nullable: true })
  description: string | null;

  @Column("varchar", { name: "image", nullable: true, length: 50 })
  image: string | null;

  @Column("tinyint", { name: "status", width: 1, default: () => "'1'" })
  status: boolean;

  @Column("timestamp", { name: "created_at", nullable: true })
  createdAt: Date | null;

  @Column("timestamp", { name: "updated_at", nullable: true })
  updatedAt: Date | null;

  @Column("varchar", { name: "tergat", nullable: true, length: 255 })
  tergat: string | null;

  @Column("bigint", { name: "zone_id", nullable: true, unsigned: true })
  zoneId: string | null;
}
