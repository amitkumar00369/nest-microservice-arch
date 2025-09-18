import { Column, Entity, PrimaryGeneratedColumn } from "typeorm";

@Entity("d_m_vehicles", { schema: "sindbad_db" })
export class DMVehicles {
  @PrimaryGeneratedColumn({ type: "bigint", name: "id", unsigned: true })
  id: string;

  @Column("varchar", { name: "type", length: 255 })
  type: string;

  @Column("double", { name: "starting_coverage_area", precision: 16, scale: 2 })
  startingCoverageArea: number;

  @Column("double", { name: "maximum_coverage_area", precision: 16, scale: 2 })
  maximumCoverageArea: number;

  @Column("double", { name: "extra_charges", precision: 16, scale: 2 })
  extraCharges: number;

  @Column("tinyint", { name: "status", width: 1, default: () => "'0'" })
  status: boolean;

  @Column("timestamp", { name: "created_at", nullable: true })
  createdAt: Date | null;

  @Column("timestamp", { name: "updated_at", nullable: true })
  updatedAt: Date | null;
}
