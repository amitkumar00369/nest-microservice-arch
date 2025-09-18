import { Column, Entity, PrimaryGeneratedColumn } from "typeorm";

@Entity("email_templates", { schema: "sindbad_db" })
export class EmailTemplates {
  @PrimaryGeneratedColumn({ type: "bigint", name: "id", unsigned: true })
  id: string;

  @Column("varchar", { name: "title", nullable: true, length: 100 })
  title: string | null;

  @Column("text", { name: "body", nullable: true })
  body: string | null;

  @Column("varchar", { name: "background_image", nullable: true, length: 100 })
  backgroundImage: string | null;

  @Column("varchar", { name: "image", nullable: true, length: 100 })
  image: string | null;

  @Column("varchar", { name: "logo", nullable: true, length: 100 })
  logo: string | null;

  @Column("varchar", { name: "icon", nullable: true, length: 100 })
  icon: string | null;

  @Column("varchar", { name: "button_name", nullable: true, length: 100 })
  buttonName: string | null;

  @Column("varchar", { name: "button_url", nullable: true, length: 255 })
  buttonUrl: string | null;

  @Column("varchar", { name: "footer_text", nullable: true, length: 255 })
  footerText: string | null;

  @Column("varchar", { name: "copyright_text", nullable: true, length: 255 })
  copyrightText: string | null;

  @Column("varchar", { name: "type", nullable: true, length: 255 })
  type: string | null;

  @Column("varchar", { name: "email_type", nullable: true, length: 255 })
  emailType: string | null;

  @Column("varchar", { name: "email_template", nullable: true, length: 255 })
  emailTemplate: string | null;

  @Column("tinyint", { name: "privacy", width: 1, default: () => "'0'" })
  privacy: boolean;

  @Column("tinyint", { name: "refund", width: 1, default: () => "'0'" })
  refund: boolean;

  @Column("tinyint", { name: "cancelation", width: 1, default: () => "'0'" })
  cancelation: boolean;

  @Column("tinyint", { name: "contact", width: 1, default: () => "'0'" })
  contact: boolean;

  @Column("tinyint", { name: "facebook", width: 1, default: () => "'0'" })
  facebook: boolean;

  @Column("tinyint", { name: "instagram", width: 1, default: () => "'0'" })
  instagram: boolean;

  @Column("tinyint", { name: "twitter", width: 1, default: () => "'0'" })
  twitter: boolean;

  @Column("tinyint", { name: "linkedin", width: 1, default: () => "'0'" })
  linkedin: boolean;

  @Column("tinyint", { name: "pinterest", width: 1, default: () => "'0'" })
  pinterest: boolean;

  @Column("tinyint", { name: "status", width: 1, default: () => "'1'" })
  status: boolean;

  @Column("timestamp", { name: "created_at", nullable: true })
  createdAt: Date | null;

  @Column("timestamp", { name: "updated_at", nullable: true })
  updatedAt: Date | null;

  @Column("text", { name: "body_2", nullable: true })
  body_2: string | null;
}
