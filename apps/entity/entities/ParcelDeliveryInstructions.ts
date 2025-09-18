import { Column, Entity, PrimaryGeneratedColumn } from "typeorm";

@Entity("parcel_delivery_instructions", { schema: "sindbad_db" })
export class ParcelDeliveryInstructions {
  @PrimaryGeneratedColumn({ type: "bigint", name: "id", unsigned: true })
  id: string;

  @Column("varchar", { name: "instruction", length: 255 })
  instruction: string;

  @Column("tinyint", { name: "status", width: 1, default: () => "'1'" })
  status: boolean;

  @Column("timestamp", { name: "created_at", nullable: true })
  createdAt: Date | null;

  @Column("timestamp", { name: "updated_at", nullable: true })
  updatedAt: Date | null;
}
