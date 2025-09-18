import { Column, Entity, PrimaryGeneratedColumn } from "typeorm";

@Entity("websockets_statistics_entries", { schema: "sindbad_db" })
export class WebsocketsStatisticsEntries {
  @PrimaryGeneratedColumn({ type: "int", name: "id", unsigned: true })
  id: number;

  @Column("varchar", { name: "app_id", length: 255 })
  appId: string;

  @Column("int", { name: "peak_connection_count" })
  peakConnectionCount: number;

  @Column("int", { name: "websocket_message_count" })
  websocketMessageCount: number;

  @Column("int", { name: "api_message_count" })
  apiMessageCount: number;

  @Column("timestamp", { name: "created_at", nullable: true })
  createdAt: Date | null;

  @Column("timestamp", { name: "updated_at", nullable: true })
  updatedAt: Date | null;
}
