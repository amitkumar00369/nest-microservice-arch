import { Column, Entity, Index, PrimaryGeneratedColumn } from "typeorm";

@Index("phone_verifications_phone_unique", ["phone"], { unique: true })
@Entity("phone_verifications", { schema: "sindbad_db" })
export class PhoneVerifications {
  @PrimaryGeneratedColumn({ type: "bigint", name: "id", unsigned: true })
  id: string;

  @Column("varchar", { name: "phone", unique: true, length: 255 })
  phone: string;

  @Column("varchar", { name: "token", length: 255 })
  token: string;

  @Column("timestamp", { name: "created_at", nullable: true })
  createdAt: Date | null;

  @Column("timestamp", { name: "updated_at", nullable: true })
  updatedAt: Date | null;

  @Column("tinyint", { name: "otp_hit_count", default: () => "'0'" })
  otpHitCount: number;

  @Column("tinyint", { name: "is_blocked", width: 1, default: () => "'0'" })
  isBlocked: boolean;

  @Column("tinyint", {
    name: "is_temp_blocked",
    width: 1,
    default: () => "'0'",
  })
  isTempBlocked: boolean;

  @Column("timestamp", { name: "temp_block_time", nullable: true })
  tempBlockTime: Date | null;
}
