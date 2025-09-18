import { Column, Entity, PrimaryGeneratedColumn } from "typeorm";

@Entity("subscription_transactions", { schema: "sindbad_db" })
export class SubscriptionTransactions {
  @PrimaryGeneratedColumn({ type: "bigint", name: "id", unsigned: true })
  id: string;

  @Column("bigint", { name: "package_id", unsigned: true })
  packageId: string;

  @Column("bigint", { name: "store_id", unsigned: true })
  storeId: string;

  @Column("bigint", {
    name: "store_subscription_id",
    nullable: true,
    unsigned: true,
  })
  storeSubscriptionId: string | null;

  @Column("double", {
    name: "price",
    precision: 24,
    scale: 3,
    default: () => "'0.000'",
  })
  price: number;

  @Column("double", {
    name: "previous_due",
    precision: 24,
    scale: 3,
    default: () => "'0.000'",
  })
  previousDue: number;

  @Column("int", { name: "validity", default: () => "'0'" })
  validity: number;

  @Column("varchar", { name: "payment_method", length: 191 })
  paymentMethod: string;

  @Column("varchar", { name: "payment_status", length: 191 })
  paymentStatus: string;

  @Column("varchar", { name: "reference", nullable: true, length: 191 })
  reference: string | null;

  @Column("double", { name: "paid_amount", precision: 24, scale: 2 })
  paidAmount: number;

  @Column("int", { name: "discount", default: () => "'0'" })
  discount: number;

  @Column("longtext", { name: "package_details" })
  packageDetails: string;

  @Column("varchar", { name: "created_by", length: 50 })
  createdBy: string;

  @Column("tinyint", { name: "is_trial", width: 1, default: () => "'0'" })
  isTrial: boolean;

  @Column("tinyint", {
    name: "transaction_status",
    width: 1,
    default: () => "'1'",
  })
  transactionStatus: boolean;

  @Column("enum", {
    name: "plan_type",
    enum: ["renew", "new_plan", "first_purchased", "free_trial"],
    default: () => "'first_purchased'",
  })
  planType: "renew" | "new_plan" | "first_purchased" | "free_trial";

  @Column("timestamp", { name: "created_at", nullable: true })
  createdAt: Date | null;

  @Column("timestamp", { name: "updated_at", nullable: true })
  updatedAt: Date | null;
}
