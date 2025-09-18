import { Column, Entity, PrimaryGeneratedColumn } from "typeorm";

@Entity("subscription_billing_and_refund_histories", { schema: "sindbad_db" })
export class SubscriptionBillingAndRefundHistories {
  @PrimaryGeneratedColumn({ type: "bigint", name: "id", unsigned: true })
  id: string;

  @Column("bigint", { name: "store_id", unsigned: true })
  storeId: string;

  @Column("bigint", { name: "subscription_id", unsigned: true })
  subscriptionId: string;

  @Column("bigint", { name: "package_id", nullable: true, unsigned: true })
  packageId: string | null;

  @Column("enum", {
    name: "transaction_type",
    enum: ["pending_bill", "refund"],
    default: () => "'pending_bill'",
  })
  transactionType: "pending_bill" | "refund";

  @Column("double", { name: "amount", precision: 24, scale: 3 })
  amount: number;

  @Column("tinyint", { name: "is_success", width: 1, default: () => "'0'" })
  isSuccess: boolean;

  @Column("varchar", { name: "reference", nullable: true, length: 191 })
  reference: string | null;

  @Column("timestamp", { name: "created_at", nullable: true })
  createdAt: Date | null;

  @Column("timestamp", { name: "updated_at", nullable: true })
  updatedAt: Date | null;
}
