import { Column, Entity } from "typeorm";

@Entity("cache", { schema: "sindbad_db" })
export class Cache {
  @Column("varchar", { primary: true, name: "key", length: 255 })
  key: string;

  @Column("mediumtext", { name: "value" })
  value: string;

  @Column("int", { name: "expiration" })
  expiration: number;
}
