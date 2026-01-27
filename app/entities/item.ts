import { BaseEntity, Cascade, EntitySchema } from "@mikro-orm/core";
import type { Visit } from "./visit";

export class Item extends BaseEntity {
  id!: number;
  slug!: string;
  type!: string;
  createdAt: Date = new Date();
  visits: Visit[] = [];
}

export const schema = new EntitySchema<Item>({
  class: Item,
  extends: BaseEntity,
  discriminatorColumn: "type",
  discriminatorMap: {
    link: "Link",
    paste: "Paste",
  },
  abstract: true,
  properties: {
    id: { type: "number", primary: true },
    slug: { type: "string", unique: true },
    type: { type: "string" },
    createdAt: { type: "date" },
    visits: {
      kind: "1:m",
      type: "Visit",
      mappedBy: "item",
    },
  },
});
