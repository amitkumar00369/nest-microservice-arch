import { Column, Entity, PrimaryGeneratedColumn } from "typeorm";

@Entity("track_deliverymen", { schema: "sindbad_db" })
export class TrackDeliverymen {
  @PrimaryGeneratedColumn({ type: "bigint", name: "id", unsigned: true })
  id: string;

  @Column("bigint", { name: "order_id", nullable: true, unsigned: true })
  orderId: string | null;

  @Column("bigint", { name: "delivery_man_id", nullable: true, unsigned: true })
  deliveryManId: string | null;

  @Column("varchar", { name: "longitude", nullable: true, length: 20 })
  longitude: string | null;

  @Column("varchar", { name: "latitude", nullable: true, length: 20 })
  latitude: string | null;

  @Column("timestamp", { name: "created_at", nullable: true })
  createdAt: Date | null;

  @Column("timestamp", { name: "updated_at", nullable: true })
  updatedAt: Date | null;
}
