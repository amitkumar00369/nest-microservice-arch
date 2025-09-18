import { Column, Entity, Index, PrimaryGeneratedColumn } from "typeorm";

@Index("users_phone_unique", ["phone"], { unique: true })
@Index("users_ref_code_unique", ["refCode"], { unique: true })
@Index("users_zone_id_index", ["zoneId"], {})
@Entity("users", { schema: "sindbad_db" })
export class Users {
  @PrimaryGeneratedColumn({ type: "bigint", name: "id", unsigned: true })
  id: string;

  @Column("varchar", { name: "f_name", nullable: true, length: 100 })
  fName: string | null;

  @Column("varchar", { name: "l_name", nullable: true, length: 100 })
  lName: string | null;

  @Column("varchar", {
    name: "phone",
    nullable: true,
    unique: true,
    length: 255,
  })
  phone: string | null;

  @Column("varchar", { name: "email", nullable: true, length: 100 })
  email: string | null;

  @Column("varchar", { name: "image", nullable: true, length: 100 })
  image: string | null;

  @Column("tinyint", {
    name: "is_phone_verified",
    width: 1,
    default: () => "'0'",
  })
  isPhoneVerified: boolean;

  @Column("timestamp", { name: "email_verified_at", nullable: true })
  emailVerifiedAt: Date | null;

  @Column("varchar", { name: "password", nullable: true, length: 100 })
  password: string | null;

  @Column("varchar", { name: "remember_token", nullable: true, length: 100 })
  rememberToken: string | null;

  @Column("timestamp", { name: "created_at", nullable: true })
  createdAt: Date | null;

  @Column("timestamp", { name: "updated_at", nullable: true })
  updatedAt: Date | null;

  @Column("varchar", { name: "interest", nullable: true, length: 255 })
  interest: string | null;

  @Column("varchar", { name: "cm_firebase_token", nullable: true, length: 255 })
  cmFirebaseToken: string | null;

  @Column("tinyint", { name: "status", width: 1, default: () => "'1'" })
  status: boolean;

  @Column("int", { name: "order_count", default: () => "'0'" })
  orderCount: number;

  @Column("varchar", { name: "login_medium", nullable: true, length: 255 })
  loginMedium: string | null;

  @Column("varchar", { name: "social_id", nullable: true, length: 255 })
  socialId: string | null;

  @Column("bigint", { name: "zone_id", nullable: true, unsigned: true })
  zoneId: string | null;

  @Column("decimal", {
    name: "wallet_balance",
    precision: 24,
    scale: 3,
    default: () => "'0.000'",
  })
  walletBalance: string;

  @Column("decimal", {
    name: "loyalty_point",
    precision: 24,
    scale: 3,
    default: () => "'0.000'",
  })
  loyaltyPoint: string;

  @Column("varchar", {
    name: "ref_code",
    nullable: true,
    unique: true,
    length: 10,
  })
  refCode: string | null;

  @Column("varchar", {
    name: "current_language_key",
    nullable: true,
    length: 255,
    default: () => "'en'",
  })
  currentLanguageKey: string | null;

  @Column("bigint", { name: "ref_by", nullable: true, unsigned: true })
  refBy: string | null;

  @Column("varchar", { name: "temp_token", nullable: true, length: 255 })
  tempToken: string | null;

  @Column("varchar", { name: "module_ids", nullable: true, length: 255 })
  moduleIds: string | null;

  @Column("tinyint", {
    name: "is_email_verified",
    width: 1,
    default: () => "'0'",
  })
  isEmailVerified: boolean;

  @Column("tinyint", { name: "is_from_pos", width: 1, default: () => "'0'" })
  isFromPos: boolean;
}
