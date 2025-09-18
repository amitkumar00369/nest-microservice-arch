import { Column, Entity, PrimaryGeneratedColumn } from "typeorm";

@Entity("customer_addresses", { schema: "sindbad_db" })
export class CustomerAddresses {
  @PrimaryGeneratedColumn({ type: "bigint", name: "id", unsigned: true })
  id: string;

  @Column("varchar", { name: "address_type", length: 100 })
  addressType: string;

  @Column("varchar", { name: "contact_person_number", length: 20 })
  contactPersonNumber: string;

  @Column("text", { name: "address", nullable: true })
  address: string | null;

  @Column("varchar", { name: "latitude", nullable: true, length: 255 })
  latitude: string | null;

  @Column("varchar", { name: "longitude", nullable: true, length: 255 })
  longitude: string | null;

  @Column("bigint", { name: "user_id", nullable: true, unsigned: true })
  userId: string | null;

  @Column("varchar", {
    name: "contact_person_name",
    nullable: true,
    length: 100,
  })
  contactPersonName: string | null;

  @Column("timestamp", { name: "created_at", nullable: true })
  createdAt: Date | null;

  @Column("timestamp", { name: "updated_at", nullable: true })
  updatedAt: Date | null;

  @Column("bigint", { name: "zone_id", unsigned: true })
  zoneId: string;

  @Column("varchar", { name: "floor", nullable: true, length: 255 })
  floor: string | null;

  @Column("varchar", { name: "road", nullable: true, length: 255 })
  road: string | null;

  @Column("varchar", { name: "house", nullable: true, length: 255 })
  house: string | null;
}
