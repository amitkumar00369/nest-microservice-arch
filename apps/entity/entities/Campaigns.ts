import {
  Column,
  Entity,
  Index,
  JoinColumn,
  ManyToOne,
  PrimaryGeneratedColumn,
} from "typeorm";
import { Modules } from "./Modules";

@Index("campaigns_module_id_foreign", ["moduleId"], {})
@Entity("campaigns", { schema: "sindbad_db" })
export class Campaigns {
  @PrimaryGeneratedColumn({ type: "bigint", name: "id", unsigned: true })
  id: string;

  @Column("varchar", { name: "title", nullable: true, length: 191 })
  title: string | null;

  @Column("varchar", { name: "image", nullable: true, length: 100 })
  image: string | null;

  @Column("text", { name: "description", nullable: true })
  description: string | null;

  @Column("tinyint", { name: "status", width: 1, default: () => "'1'" })
  status: boolean;

  @Column("bigint", { name: "admin_id", nullable: true, unsigned: true })
  adminId: string | null;

  @Column("timestamp", { name: "created_at", nullable: true })
  createdAt: Date | null;

  @Column("timestamp", { name: "updated_at", nullable: true })
  updatedAt: Date | null;

  @Column("date", { name: "start_date", nullable: true })
  startDate: string | null;

  @Column("date", { name: "end_date", nullable: true })
  endDate: string | null;

  @Column("time", { name: "start_time", nullable: true })
  startTime: string | null;

  @Column("time", { name: "end_time", nullable: true })
  endTime: string | null;

  @Column("bigint", { name: "module_id", unsigned: true })
  moduleId: string;

  @ManyToOne(() => Modules, (modules) => modules.campaigns, {
    onDelete: "NO ACTION",
    onUpdate: "NO ACTION",
  })
  @JoinColumn([{ name: "module_id", referencedColumnName: "id" }])
  module: Modules;
}
