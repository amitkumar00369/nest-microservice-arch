import { Column, Entity, PrimaryGeneratedColumn } from "typeorm";

@Entity("soft_credentials", { schema: "sindbad_db" })
export class SoftCredentials {
  @PrimaryGeneratedColumn({ type: "bigint", name: "id", unsigned: true })
  id: string;

  @Column("varchar", { name: "key", nullable: true, length: 255 })
  key: string | null;

  @Column("longtext", { name: "value", nullable: true })
  value: string | null;

  @Column("timestamp", { name: "created_at", nullable: true })
  createdAt: Date | null;

  @Column("timestamp", { name: "updated_at", nullable: true })
  updatedAt: Date | null;
}
