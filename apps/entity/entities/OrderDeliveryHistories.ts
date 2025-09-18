import { Column, Entity, PrimaryGeneratedColumn } from "typeorm";

@Entity("order_delivery_histories", { schema: "sindbad_db" })
export class OrderDeliveryHistories {
  @PrimaryGeneratedColumn({ type: "bigint", name: "id", unsigned: true })
  id: string;

  @Column("bigint", { name: "order_id", nullable: true, unsigned: true })
  orderId: string | null;

  @Column("bigint", { name: "delivery_man_id", nullable: true, unsigned: true })
  deliveryManId: string | null;

  @Column("datetime", { name: "start_time", nullable: true })
  startTime: Date | null;

  @Column("datetime", { name: "end_time", nullable: true })
  endTime: Date | null;

  @Column("varchar", { name: "start_location", nullable: true, length: 255 })
  startLocation: string | null;

  @Column("varchar", { name: "end_location", nullable: true, length: 255 })
  endLocation: string | null;

  @Column("timestamp", { name: "created_at", nullable: true })
  createdAt: Date | null;

  @Column("timestamp", { name: "updated_at", nullable: true })
  updatedAt: Date | null;
}
