import { Column, Entity, PrimaryGeneratedColumn } from "typeorm";

@Entity("delivery_histories", { schema: "sindbad_db" })
export class DeliveryHistories {
  @PrimaryGeneratedColumn({ type: "bigint", name: "id", unsigned: true })
  id: string;

  @Column("bigint", { name: "order_id", nullable: true, unsigned: true })
  orderId: string | null;

  @Column("bigint", { name: "delivery_man_id", nullable: true, unsigned: true })
  deliveryManId: string | null;

  @Column("datetime", { name: "time", nullable: true })
  time: Date | null;

  @Column("varchar", { name: "longitude", nullable: true, length: 255 })
  longitude: string | null;

  @Column("varchar", { name: "latitude", nullable: true, length: 255 })
  latitude: string | null;

  @Column("varchar", { name: "location", nullable: true, length: 255 })
  location: string | null;

  @Column("timestamp", { name: "created_at", nullable: true })
  createdAt: Date | null;

  @Column("timestamp", { name: "updated_at", nullable: true })
  updatedAt: Date | null;
}
