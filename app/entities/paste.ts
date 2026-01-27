import { EntitySchema } from "@mikro-orm/core";
import { Item } from "./item";

export class Paste extends Item {
  content!: string;

  constructor(slug: string, content: string) {
    super();
    this.slug = slug;
    this.content = content;
  }
}

export const schema = new EntitySchema<Paste, Item>({
  class: Paste,
  extends: Item,
  properties: {
    content: { type: "string" },
  },
});
