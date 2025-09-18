import { Column, Entity, PrimaryGeneratedColumn } from "typeorm";

@Entity("pharmacy_item_details", { schema: "sindbad_db" })
export class PharmacyItemDetails {
  @PrimaryGeneratedColumn({ type: "bigint", name: "id", unsigned: true })
  id: string;

  @Column("bigint", { name: "item_id", nullable: true, unsigned: true })
  itemId: string | null;

  @Column("bigint", {
    name: "common_condition_id",
    nullable: true,
    unsigned: true,
  })
  commonConditionId: string | null;

  @Column("tinyint", { name: "is_basic", width: 1, default: () => "'0'" })
  isBasic: boolean;

  @Column("bigint", { name: "temp_product_id", nullable: true, unsigned: true })
  tempProductId: string | null;

  @Column("timestamp", { name: "created_at", nullable: true })
  createdAt: Date | null;

  @Column("timestamp", { name: "updated_at", nullable: true })
  updatedAt: Date | null;

  @Column("tinyint", {
    name: "is_prescription_required",
    width: 1,
    default: () => "'0'",
  })
  isPrescriptionRequired: boolean;
}
