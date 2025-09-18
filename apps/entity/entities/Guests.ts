import { Column, Entity, PrimaryGeneratedColumn } from "typeorm";

@Entity("guests", { schema: "sindbad_db" })
export class Guests {
  @PrimaryGeneratedColumn({ type: "bigint", name: "id", unsigned: true })
  id: string;

  @Column("varchar", { name: "ip_address", nullable: true, length: 255 })
  ipAddress: string | null;

  @Column("varchar", { name: "fcm_token", nullable: true, length: 255 })
  fcmToken: string | null;

  @Column("timestamp", { name: "created_at", nullable: true })
  createdAt: Date | null;

  @Column("timestamp", { name: "updated_at", nullable: true })
  updatedAt: Date | null;
}
