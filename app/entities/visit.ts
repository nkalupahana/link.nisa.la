import { BaseEntity, Cascade, EntitySchema } from "@mikro-orm/core";
import type { Item } from "./item";

export class Visit extends BaseEntity {
  id!: number;
  item!: Item;
  country?: string;
  createdAt: Date = new Date();

  constructor(item: Item) {
    super();
    this.item = item;
  }
}

export const schema = new EntitySchema<Visit>({
  class: Visit,
  extends: BaseEntity,
  properties: {
    id: { type: "number", primary: true },
    country: { type: "string", nullable: true },
    item: {
      kind: "m:1",
      type: "Item",
      inversedBy: "visits",
      cascade: [Cascade.ALL],
      nullable: false,
    },
    createdAt: { type: "date" },
  },
});
