import { Column, Entity } from "typeorm";

@Entity("payment_requests", { schema: "sindbad_db" })
export class PaymentRequests {
  @Column("char", { name: "id", length: 36 })
  id: string;

  @Column("varchar", { name: "payer_id", nullable: true, length: 64 })
  payerId: string | null;

  @Column("varchar", { name: "receiver_id", nullable: true, length: 64 })
  receiverId: string | null;

  @Column("decimal", {
    name: "payment_amount",
    precision: 24,
    scale: 2,
    default: () => "'0.00'",
  })
  paymentAmount: string;

  @Column("varchar", {
    name: "gateway_callback_url",
    nullable: true,
    length: 191,
  })
  gatewayCallbackUrl: string | null;

  @Column("varchar", { name: "success_hook", nullable: true, length: 100 })
  successHook: string | null;

  @Column("varchar", { name: "failure_hook", nullable: true, length: 100 })
  failureHook: string | null;

  @Column("varchar", { name: "transaction_id", nullable: true, length: 100 })
  transactionId: string | null;

  @Column("varchar", {
    name: "currency_code",
    length: 20,
    default: () => "'USD'",
  })
  currencyCode: string;

  @Column("varchar", { name: "payment_method", nullable: true, length: 50 })
  paymentMethod: string | null;

  @Column("longtext", { name: "additional_data", nullable: true })
  additionalData: string | null;

  @Column("tinyint", { name: "is_paid", width: 1, default: () => "'0'" })
  isPaid: boolean;

  @Column("timestamp", { name: "created_at", nullable: true })
  createdAt: Date | null;

  @Column("timestamp", { name: "updated_at", nullable: true })
  updatedAt: Date | null;

  @Column("longtext", { name: "payer_information", nullable: true })
  payerInformation: string | null;

  @Column("varchar", {
    name: "external_redirect_link",
    nullable: true,
    length: 255,
  })
  externalRedirectLink: string | null;

  @Column("longtext", { name: "receiver_information", nullable: true })
  receiverInformation: string | null;

  @Column("varchar", { name: "attribute_id", nullable: true, length: 64 })
  attributeId: string | null;

  @Column("varchar", { name: "attribute", nullable: true, length: 255 })
  attribute: string | null;

  @Column("varchar", { name: "payment_platform", nullable: true, length: 255 })
  paymentPlatform: string | null;
}
