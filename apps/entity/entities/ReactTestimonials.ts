import { Column, Entity, PrimaryGeneratedColumn } from "typeorm";

@Entity("react_testimonials", { schema: "sindbad_db" })
export class ReactTestimonials {
  @PrimaryGeneratedColumn({ type: "bigint", name: "id", unsigned: true })
  id: string;

  @Column("varchar", { name: "name", nullable: true, length: 100 })
  name: string | null;

  @Column("varchar", { name: "designation", nullable: true, length: 100 })
  designation: string | null;

  @Column("text", { name: "review", nullable: true })
  review: string | null;

  @Column("varchar", { name: "reviewer_image", nullable: true, length: 255 })
  reviewerImage: string | null;

  @Column("varchar", { name: "company_image", nullable: true, length: 255 })
  companyImage: string | null;

  @Column("tinyint", { name: "status", width: 1, default: () => "'1'" })
  status: boolean;

  @Column("timestamp", { name: "created_at", nullable: true })
  createdAt: Date | null;

  @Column("timestamp", { name: "updated_at", nullable: true })
  updatedAt: Date | null;
}
