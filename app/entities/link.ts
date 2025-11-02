import { Entity, EntitySchema, Property } from "@mikro-orm/core";
import { Item } from "./item";

export class Link extends Item {
  url!: string;

  constructor(slug: string, url: string) {
    super();
    this.slug = slug;
    this.url = url;
  }
}

export const schema = new EntitySchema<Link, Item>({
  class: Link,
  extends: Item,
  properties: {
    url: { type: "string" },
  },
});
