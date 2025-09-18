import { Column, Entity, PrimaryGeneratedColumn } from "typeorm";

@Entity("store_schedule", { schema: "sindbad_db" })
export class StoreSchedule {
  @PrimaryGeneratedColumn({ type: "bigint", name: "id", unsigned: true })
  id: string;

  @Column("bigint", { name: "store_id", unsigned: true })
  storeId: string;

  @Column("int", { name: "day" })
  day: number;

  @Column("time", { name: "opening_time", nullable: true })
  openingTime: string | null;

  @Column("time", { name: "closing_time", nullable: true })
  closingTime: string | null;

  @Column("timestamp", { name: "created_at", nullable: true })
  createdAt: Date | null;

  @Column("timestamp", { name: "updated_at", nullable: true })
  updatedAt: Date | null;
}
