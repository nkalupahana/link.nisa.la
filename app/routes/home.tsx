import type { Route } from "./+types/home";
import { Welcome } from "../welcome/welcome";
import orm from "~/db";
import { Item } from "~/entities/item";
import { RequestContext } from "@mikro-orm/postgresql";

export function meta() {
  return [
    { title: "New React Router App" },
    { name: "description", content: "Welcome to React Router!" },
  ];
}

export async function loader() {
  const items = await orm.em.fork().find(Item, {});
  return items;
}

export default function Home({ loaderData }: Route.ComponentProps) {
  console.log(loaderData);
  return <Welcome />;
}
