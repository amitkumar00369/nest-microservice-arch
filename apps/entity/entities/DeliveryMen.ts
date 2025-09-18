import { Column, Entity, Index, PrimaryGeneratedColumn } from "typeorm";

@Index("delivery_men_phone_unique", ["phone"], { unique: true })
@Entity("delivery_men", { schema: "sindbad_db" })
export class DeliveryMen {
  @PrimaryGeneratedColumn({ type: "bigint", name: "id", unsigned: true })
  id: string;

  @Column("varchar", { name: "f_name", nullable: true, length: 100 })
  fName: string | null;

  @Column("varchar", { name: "l_name", nullable: true, length: 100 })
  lName: string | null;

  @Column("varchar", { name: "phone", unique: true, length: 20 })
  phone: string;

  @Column("varchar", { name: "email", nullable: true, length: 100 })
  email: string | null;

  @Column("varchar", { name: "identity_number", nullable: true, length: 30 })
  identityNumber: string | null;

  @Column("varchar", { name: "identity_type", nullable: true, length: 50 })
  identityType: string | null;

  @Column("varchar", { name: "identity_image", nullable: true, length: 255 })
  identityImage: string | null;

  @Column("varchar", { name: "image", nullable: true, length: 100 })
  image: string | null;

  @Column("varchar", { name: "password", length: 100 })
  password: string;

  @Column("varchar", { name: "auth_token", nullable: true, length: 255 })
  authToken: string | null;

  @Column("varchar", { name: "fcm_token", nullable: true, length: 255 })
  fcmToken: string | null;

  @Column("bigint", { name: "zone_id", nullable: true })
  zoneId: string | null;

  @Column("timestamp", { name: "created_at", nullable: true })
  createdAt: Date | null;

  @Column("timestamp", { name: "updated_at", nullable: true })
  updatedAt: Date | null;

  @Column("tinyint", { name: "status", width: 1, default: () => "'1'" })
  status: boolean;

  @Column("tinyint", { name: "active", width: 1, default: () => "'1'" })
  active: boolean;

  @Column("tinyint", { name: "earning", width: 1, default: () => "'1'" })
  earning: boolean;

  @Column("int", { name: "current_orders", default: () => "'0'" })
  currentOrders: number;

  @Column("varchar", {
    name: "type",
    length: 191,
    default: () => "'zone_wise'",
  })
  type: string;

  @Column("bigint", { name: "store_id", nullable: true })
  storeId: string | null;

  @Column("enum", {
    name: "application_status",
    enum: ["approved", "denied", "pending"],
    default: () => "'approved'",
  })
  applicationStatus: "approved" | "denied" | "pending";

  @Column("int", { name: "order_count", unsigned: true, default: () => "'0'" })
  orderCount: number;

  @Column("int", {
    name: "assigned_order_count",
    unsigned: true,
    default: () => "'0'",
  })
  assignedOrderCount: number;

  @Column("bigint", { name: "vehicle_id", nullable: true, unsigned: true })
  vehicleId: string | null;
}
