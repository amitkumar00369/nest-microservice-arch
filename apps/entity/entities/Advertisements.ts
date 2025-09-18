import { Column, Entity, PrimaryGeneratedColumn } from "typeorm";

@Entity("advertisements", { schema: "sindbad_db" })
export class Advertisements {
  @PrimaryGeneratedColumn({ type: "bigint", name: "id", unsigned: true })
  id: string;

  @Column("bigint", { name: "store_id", unsigned: true })
  storeId: string;

  @Column("bigint", { name: "module_id", nullable: true, unsigned: true })
  moduleId: string | null;

  @Column("varchar", { name: "module_type", nullable: true, length: 255 })
  moduleType: string | null;

  @Column("enum", {
    name: "add_type",
    enum: ["video_promotion", "store_promotion"],
    default: () => "'store_promotion'",
  })
  addType: "video_promotion" | "store_promotion";

  @Column("varchar", { name: "title", nullable: true, length: 255 })
  title: string | null;

  @Column("text", { name: "description", nullable: true })
  description: string | null;

  @Column("date", { name: "start_date" })
  startDate: string;

  @Column("date", { name: "end_date" })
  endDate: string;

  @Column("text", { name: "pause_note", nullable: true })
  pauseNote: string | null;

  @Column("text", { name: "cancellation_note", nullable: true })
  cancellationNote: string | null;

  @Column("varchar", { name: "cover_image", nullable: true, length: 255 })
  coverImage: string | null;

  @Column("varchar", { name: "profile_image", nullable: true, length: 255 })
  profileImage: string | null;

  @Column("varchar", { name: "video_attachment", nullable: true, length: 255 })
  videoAttachment: string | null;

  @Column("int", { name: "priority", nullable: true })
  priority: number | null;

  @Column("tinyint", {
    name: "is_rating_active",
    width: 1,
    default: () => "'0'",
  })
  isRatingActive: boolean;

  @Column("tinyint", {
    name: "is_review_active",
    width: 1,
    default: () => "'0'",
  })
  isReviewActive: boolean;

  @Column("tinyint", { name: "is_paid", width: 1, default: () => "'0'" })
  isPaid: boolean;

  @Column("tinyint", { name: "is_updated", width: 1, default: () => "'0'" })
  isUpdated: boolean;

  @Column("bigint", { name: "created_by_id", unsigned: true })
  createdById: string;

  @Column("varchar", { name: "created_by_type", length: 255 })
  createdByType: string;

  @Column("enum", {
    name: "status",
    enum: ["pending", "running", "approved", "expired", "denied", "paused"],
    default: () => "'pending'",
  })
  status: "pending" | "running" | "approved" | "expired" | "denied" | "paused";

  @Column("timestamp", { name: "created_at", nullable: true })
  createdAt: Date | null;

  @Column("timestamp", { name: "updated_at", nullable: true })
  updatedAt: Date | null;
}
