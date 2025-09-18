import { Column, Entity, PrimaryGeneratedColumn } from "typeorm";

@Entity("offline_payment_methods", { schema: "sindbad_db" })
export class OfflinePaymentMethods {
  @PrimaryGeneratedColumn({ type: "bigint", name: "id", unsigned: true })
  id: string;

  @Column("varchar", { name: "method_name", length: 255 })
  methodName: string;

  @Column("text", { name: "method_fields" })
  methodFields: string;

  @Column("text", { name: "method_informations" })
  methodInformations: string;

  @Column("tinyint", { name: "status", default: () => "'0'" })
  status: number;

  @Column("timestamp", { name: "created_at", nullable: true })
  createdAt: Date | null;

  @Column("timestamp", { name: "updated_at", nullable: true })
  updatedAt: Date | null;
}
