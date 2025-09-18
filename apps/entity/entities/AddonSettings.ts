import { Column, Entity, Index } from "typeorm";

@Index("payment_settings_id_index", ["id"], {})
@Entity("addon_settings", { schema: "sindbad_db" })
export class AddonSettings {
  @Column("char", { primary: true, name: "id", length: 36 })
  id: string;

  @Column("varchar", { name: "key_name", nullable: true, length: 191 })
  keyName: string | null;

  @Column("longtext", { name: "live_values", nullable: true })
  liveValues: string | null;

  @Column("longtext", { name: "test_values", nullable: true })
  testValues: string | null;

  @Column("varchar", { name: "settings_type", nullable: true, length: 255 })
  settingsType: string | null;

  @Column("varchar", { name: "mode", length: 20, default: () => "'live'" })
  mode: string;

  @Column("tinyint", { name: "is_active", width: 1, default: () => "'1'" })
  isActive: boolean;

  @Column("timestamp", { name: "created_at", nullable: true })
  createdAt: Date | null;

  @Column("timestamp", { name: "updated_at", nullable: true })
  updatedAt: Date | null;

  @Column("longtext", { name: "additional_data", nullable: true })
  additionalData: string | null;
}
