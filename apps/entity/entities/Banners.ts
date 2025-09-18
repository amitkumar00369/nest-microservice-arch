import {
  Column,
  Entity,
  Index,
  JoinColumn,
  ManyToOne,
  PrimaryGeneratedColumn,
} from "typeorm";
import { Modules } from "./Modules";

@Index("banners_module_id_foreign", ["moduleId"], {})
@Entity("banners", { schema: "sindbad_db" })
export class Banners {
  @PrimaryGeneratedColumn({ type: "bigint", name: "id", unsigned: true })
  id: string;

  @Column("varchar", { name: "title", nullable: true, length: 255 })
  title: string | null;

  @Column("varchar", { name: "type", length: 255 })
  type: string;

  @Column("varchar", { name: "image", nullable: true, length: 255 })
  image: string | null;

  @Column("tinyint", { name: "status", width: 1, default: () => "'1'" })
  status: boolean;

  @Column("varchar", { name: "data", length: 255 })
  data: string;

  @Column("timestamp", { name: "created_at", nullable: true })
  createdAt: Date | null;

  @Column("timestamp", { name: "updated_at", nullable: true })
  updatedAt: Date | null;

  @Column("bigint", { name: "zone_id", unsigned: true })
  zoneId: string;

  @Column("bigint", { name: "module_id", unsigned: true })
  moduleId: string;

  @Column("tinyint", { name: "featured", width: 1, default: () => "'0'" })
  featured: boolean;

  @Column("varchar", { name: "default_link", nullable: true, length: 255 })
  defaultLink: string | null;

  @Column("varchar", {
    name: "created_by",
    length: 255,
    default: () => "'admin'",
  })
  createdBy: string;

  @ManyToOne(() => Modules, (modules) => modules.banners, {
    onDelete: "NO ACTION",
    onUpdate: "NO ACTION",
  })
  @JoinColumn([{ name: "module_id", referencedColumnName: "id" }])
  module: Modules;
}
