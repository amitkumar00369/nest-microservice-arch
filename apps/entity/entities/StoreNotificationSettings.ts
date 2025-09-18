import { Column, Entity, PrimaryGeneratedColumn } from "typeorm";

@Entity("store_notification_settings", { schema: "sindbad_db" })
export class StoreNotificationSettings {
  @PrimaryGeneratedColumn({ type: "bigint", name: "id", unsigned: true })
  id: string;

  @Column("varchar", { name: "title", nullable: true, length: 255 })
  title: string | null;

  @Column("text", { name: "sub_title", nullable: true })
  subTitle: string | null;

  @Column("varchar", { name: "key", nullable: true, length: 255 })
  key: string | null;

  @Column("bigint", { name: "store_id", unsigned: true })
  storeId: string;

  @Column("enum", {
    name: "mail_status",
    enum: ["active", "inactive", "disable"],
    default: () => "'disable'",
  })
  mailStatus: "active" | "inactive" | "disable";

  @Column("enum", {
    name: "sms_status",
    enum: ["active", "inactive", "disable"],
    default: () => "'disable'",
  })
  smsStatus: "active" | "inactive" | "disable";

  @Column("enum", {
    name: "push_notification_status",
    enum: ["active", "inactive", "disable"],
    default: () => "'disable'",
  })
  pushNotificationStatus: "active" | "inactive" | "disable";

  @Column("timestamp", { name: "created_at", nullable: true })
  createdAt: Date | null;

  @Column("timestamp", { name: "updated_at", nullable: true })
  updatedAt: Date | null;
}
