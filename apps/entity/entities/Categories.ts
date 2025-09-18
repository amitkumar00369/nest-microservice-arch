import {
  Column,
  Entity,
  Index,
  JoinColumn,
  ManyToOne,
  PrimaryGeneratedColumn,
} from "typeorm";
import { Modules } from "./Modules";

@Index("categories_module_id_foreign", ["moduleId"], {})
@Entity("categories", { schema: "sindbad_db" })
export class Categories {
  @PrimaryGeneratedColumn({ type: "bigint", name: "id", unsigned: true })
  id: string;

  @Column("varchar", { name: "name", length: 191 })
  name: string;

  @Column("varchar", { name: "image", length: 255, default: () => "'def.png'" })
  image: string;

  @Column("int", { name: "parent_id" })
  parentId: number;

  @Column("int", { name: "position" })
  position: number;

  @Column("tinyint", { name: "status", width: 1, default: () => "'1'" })
  status: boolean;

  @Column("timestamp", { name: "created_at", nullable: true })
  createdAt: Date | null;

  @Column("timestamp", { name: "updated_at", nullable: true })
  updatedAt: Date | null;

  @Column("int", { name: "priority", default: () => "'0'" })
  priority: number;

  @Column("bigint", { name: "module_id", unsigned: true })
  moduleId: string;

  @Column("varchar", { name: "slug", nullable: true, length: 255 })
  slug: string | null;

  @Column("tinyint", { name: "featured", width: 1, default: () => "'0'" })
  featured: boolean;

  @ManyToOne(() => Modules, (modules) => modules.categories, {
    onDelete: "NO ACTION",
    onUpdate: "NO ACTION",
  })
  @JoinColumn([{ name: "module_id", referencedColumnName: "id" }])
  module: Modules;
}
