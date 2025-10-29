import { BaseEntity, Entity, PrimaryKey, Property } from "@mikro-orm/core";

@Entity()
export class Item extends BaseEntity {
  @PrimaryKey()
  id!: number;

  @Property()
  slug!: string;

  @Property()
  createdAt: Date = new Date();
}
