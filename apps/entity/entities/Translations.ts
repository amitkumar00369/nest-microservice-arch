import { Column, Entity, Index, PrimaryGeneratedColumn } from "typeorm";

@Index("translations_translationable_id_index", ["translationableId"], {})
@Index("translations_locale_index", ["locale"], {})
@Entity("translations", { schema: "sindbad_db" })
export class Translations {
  @PrimaryGeneratedColumn({ type: "bigint", name: "id", unsigned: true })
  id: string;

  @Column("varchar", { name: "translationable_type", length: 255 })
  translationableType: string;

  @Column("bigint", { name: "translationable_id", unsigned: true })
  translationableId: string;

  @Column("varchar", { name: "locale", length: 255 })
  locale: string;

  @Column("varchar", { name: "key", nullable: true, length: 255 })
  key: string | null;

  @Column("text", { name: "value", nullable: true })
  value: string | null;

  @Column("timestamp", { name: "created_at", nullable: true })
  createdAt: Date | null;

  @Column("timestamp", { name: "updated_at", nullable: true })
  updatedAt: Date | null;
}
