import { Item } from "~/entities/item";
import type { Route } from "./+types/redirect";
import orm from "~/db";
import type { Link } from "~/entities/link";
import { Visit } from "~/entities/visit";
import type { Paste } from "~/entities/paste";

const createVisit = async (item: Item, request: Request) => {
  const visit = new Visit(item);
  const country = request.headers.get("cf-ipcountry");
  if (country) visit.country = country;
  orm.em.persistAndFlush(visit);
};

export async function loader({ request, params }: Route.LoaderArgs) {
  const slug = params["*"];
  const item = await orm.em.findOne(Item, { slug });

  if (!item) {
    throw new Response("Not Found", { status: 404 });
  } else if (item.type === "link") {
    await createVisit(item, request);
    const link = item as Link;
    return Response.redirect(link.url);
  } else if (item.type === "paste") {
    await createVisit(item, request);
    const paste = item as Paste;
    return new Response(paste.content, {
      headers: {
        "Content-Type": "text/plain",
      },
    });
  } else {
    throw new Response(`Type not understood`, { status: 500 });
  }
}

const Redirect = () => {
  return <div>Redirecting...</div>;
};

export default Redirect;
