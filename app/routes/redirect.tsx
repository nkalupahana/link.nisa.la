import { Item } from "~/entities/item";
import type { Route } from "./+types/redirect";
import orm from "~/db";
import type { Link } from "~/entities/link";
import { Visit } from "~/entities/visit";
import type { Paste } from "~/entities/paste";
import { Button, Container, Stack, Textarea } from "@mantine/core";
import { IconCopy } from "@tabler/icons-react";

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
    return {
      type: "paste",
      content: paste.content,
    };
  } else {
    throw new Response(`Type not understood`, { status: 500 });
  }
}

const Redirect = ({ loaderData }: Route.ComponentProps) => {
  return (
    <Container my="md">
      {loaderData.type === "paste" ? (
        <Stack>
          <div>
            <Button
              leftSection={<IconCopy size={16} />}
              onClick={() => navigator.clipboard.writeText(loaderData.content)}
            >
              Copy
            </Button>
          </div>
          <Textarea value={loaderData.content} readOnly autosize />
        </Stack>
      ) : (
        <div>Redirecting...</div>
      )}
    </Container>
  );
};

export default Redirect;
