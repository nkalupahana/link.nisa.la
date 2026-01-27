import orm from "~/db";
import { Link } from "~/entities/link";
import type { Route } from "./+types/links";
import { performAction } from "~/lib/admin/links";
import AdminTable from "~/components/AdminTable";
import { TextInput } from "@mantine/core";

export const meta = () => {
  return [{ title: "Admin | Links" }];
};

export const loader = async () => {
  const links = await orm.em.find(Link, {}, { populate: ["visits"] });
  return links.map((link) => ({
    id: link.id,
    slug: link.slug,
    url: link.url,
    visits: link.visits.length,
  }));
};

export const action = async ({ request }: Route.ActionArgs) => {
  const formData = await request.formData();
  return performAction(formData);
};

const Links = ({ loaderData }: Route.ComponentProps) => {
  return (
    <AdminTable
      entity="Link"
      data={loaderData}
      propertyName="URL"
      getValue={(link) => link.url}
      editorComponent={({ item }) => (
        <TextInput
          type="url"
          label="URL"
          name="url"
          placeholder="URL"
          defaultValue={item?.url || ""}
          required
        />
      )}
    />
  );
};

export default Links;
