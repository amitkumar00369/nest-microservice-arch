import { Column, Entity, PrimaryGeneratedColumn } from "typeorm";

@Entity("withdrawal_methods", { schema: "sindbad_db" })
export class WithdrawalMethods {
  @PrimaryGeneratedColumn({ type: "bigint", name: "id", unsigned: true })
  id: string;

  @Column("varchar", { name: "method_name", length: 255 })
  methodName: string;

  @Column("text", { name: "method_fields" })
  methodFields: string;

  @Column("tinyint", { name: "is_default", default: () => "'0'" })
  isDefault: number;

  @Column("tinyint", { name: "is_active", default: () => "'1'" })
  isActive: number;

  @Column("timestamp", { name: "created_at", nullable: true })
  createdAt: Date | null;

  @Column("timestamp", { name: "updated_at", nullable: true })
  updatedAt: Date | null;
}
