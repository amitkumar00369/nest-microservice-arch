import { Column, Entity, PrimaryGeneratedColumn } from "typeorm";

@Entity("employee_roles", { schema: "sindbad_db" })
export class EmployeeRoles {
  @PrimaryGeneratedColumn({ type: "bigint", name: "id", unsigned: true })
  id: string;

  @Column("varchar", { name: "name", length: 100 })
  name: string;

  @Column("text", { name: "modules", nullable: true })
  modules: string | null;

  @Column("tinyint", { name: "status", width: 1, default: () => "'1'" })
  status: boolean;

  @Column("timestamp", { name: "created_at", nullable: true })
  createdAt: Date | null;

  @Column("timestamp", { name: "updated_at", nullable: true })
  updatedAt: Date | null;

  @Column("bigint", { name: "store_id", nullable: true, unsigned: true })
  storeId: string | null;
}
