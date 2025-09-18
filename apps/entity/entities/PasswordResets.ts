import { Column, Entity, Index } from "typeorm";

@Index("password_resets_email_index", ["email"], {})
@Entity("password_resets", { schema: "sindbad_db" })
export class PasswordResets {
  @Column("varchar", { name: "email", nullable: true, length: 255 })
  email: string | null;

  @Column("varchar", { name: "token", length: 255 })
  token: string;

  @Column("timestamp", { name: "created_at", nullable: true })
  createdAt: Date | null;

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

  @Column("varchar", {
    name: "created_by",
    nullable: true,
    length: 50,
    default: () => "'user'",
  })
  createdBy: string | null;

  @Column("varchar", { name: "phone", nullable: true, length: 50 })
  phone: string | null;
}
