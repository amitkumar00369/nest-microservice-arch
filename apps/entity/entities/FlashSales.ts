import { Column, Entity, PrimaryGeneratedColumn } from "typeorm";

@Entity("flash_sales", { schema: "sindbad_db" })
export class FlashSales {
  @PrimaryGeneratedColumn({ type: "bigint", name: "id", unsigned: true })
  id: string;

  @Column("bigint", { name: "module_id", unsigned: true })
  moduleId: string;

  @Column("varchar", { name: "title", nullable: true, length: 100 })
  title: string | null;

  @Column("tinyint", { name: "is_publish", width: 1, default: () => "'1'" })
  isPublish: boolean;

  @Column("double", {
    name: "admin_discount_percentage",
    precision: 24,
    scale: 3,
  })
  adminDiscountPercentage: number;

  @Column("double", {
    name: "vendor_discount_percentage",
    precision: 24,
    scale: 3,
  })
  vendorDiscountPercentage: number;

  @Column("datetime", { name: "start_date", nullable: true })
  startDate: Date | null;

  @Column("datetime", { name: "end_date", nullable: true })
  endDate: Date | null;

  @Column("timestamp", { name: "created_at", nullable: true })
  createdAt: Date | null;

  @Column("timestamp", { name: "updated_at", nullable: true })
  updatedAt: Date | null;
}
