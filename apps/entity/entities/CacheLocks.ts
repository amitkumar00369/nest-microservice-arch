import { Column, Entity } from "typeorm";

@Entity("cache_locks", { schema: "sindbad_db" })
export class CacheLocks {
  @Column("varchar", { primary: true, name: "key", length: 255 })
  key: string;

  @Column("varchar", { name: "owner", length: 255 })
  owner: string;

  @Column("int", { name: "expiration" })
  expiration: number;
}
