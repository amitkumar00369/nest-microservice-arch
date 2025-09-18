import { Column, Entity, PrimaryGeneratedColumn } from "typeorm";

@Entity("disbursement_withdrawal_methods", { schema: "sindbad_db" })
export class DisbursementWithdrawalMethods {
  @PrimaryGeneratedColumn({ type: "bigint", name: "id", unsigned: true })
  id: string;

  @Column("bigint", { name: "store_id", nullable: true, unsigned: true })
  storeId: string | null;

  @Column("bigint", { name: "delivery_man_id", nullable: true, unsigned: true })
  deliveryManId: string | null;

  @Column("bigint", { name: "withdrawal_method_id", unsigned: true })
  withdrawalMethodId: string;

  @Column("varchar", { name: "method_name", length: 255 })
  methodName: string;

  @Column("text", { name: "method_fields" })
  methodFields: string;

  @Column("tinyint", { name: "is_default", default: () => "'0'" })
  isDefault: number;

  @Column("timestamp", { name: "created_at", nullable: true })
  createdAt: Date | null;

  @Column("timestamp", { name: "updated_at", nullable: true })
  updatedAt: Date | null;
}
