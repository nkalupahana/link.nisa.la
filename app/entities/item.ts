import { BaseEntity, EntitySchema } from "@mikro-orm/core";

export class Item extends BaseEntity {
  id!: number;
  slug!: string;
  type!: string;
  createdAt: Date = new Date();
}

export const schema = new EntitySchema<Item>({
  class: Item,
  extends: BaseEntity,
  discriminatorColumn: "type",
  discriminatorMap: {
    link: "Link",
  },
  abstract: true,
  properties: {
    id: { type: "number", primary: true },
    slug: { type: "string", unique: true },
    type: { type: "string" },
    createdAt: { type: "date" },
  },
});
