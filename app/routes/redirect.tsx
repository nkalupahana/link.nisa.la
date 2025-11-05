import { Item } from "~/entities/item";
import type { Route } from "./+types/redirect";
import orm from "~/db";
import type { Link } from "~/entities/link";

export async function loader({ request, params }: Route.LoaderArgs) {
  console.log(request.headers);
  const slug = params["*"];
  const item = await orm.em.findOne(Item, { slug });

  if (!item) {
    throw new Response("Not Found", { status: 404 });
  } else if (item.type === "link") {
    const link = item as Link;
    return Response.redirect(link.url);
  } else {
    throw new Response(`Type not understood: ${item.type}`, { status: 500 });
  }
}

const Redirect = () => {
  return <div>Redirecting...</div>;
};

export default Redirect;
