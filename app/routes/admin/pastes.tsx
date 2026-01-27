import orm from "~/db";
import type { Route } from "./+types/pastes";
import AdminTable from "~/components/AdminTable";
import { Paste } from "~/entities/paste";
import { Textarea } from "@mantine/core";
import { performAction } from "~/lib/admin/pastes";

export const meta = () => {
  return [{ title: "Admin | Pastes" }];
};

export const loader = async () => {
  const pastes = await orm.em.find(Paste, {}, { populate: ["visits"] });
  return pastes.map((paste) => ({
    id: paste.id,
    slug: paste.slug,
    content: paste.content,
    visits: paste.visits.length,
  }));
};

export const action = async ({ request }: Route.ActionArgs) => {
  const formData = await request.formData();
  return performAction(formData);
};

const Pastes = ({ loaderData }: Route.ComponentProps) => {
  return (
    <AdminTable
      entity="Paste"
      data={loaderData}
      propertyName="Content"
      getValue={(paste) => paste.content}
      editorComponent={({ item }) => (
        <Textarea
          label="Content"
          name="content"
          placeholder="Content"
          defaultValue={item?.content || ""}
          required
          autosize
          maxRows={10}
          minRows={3}
        />
      )}
    />
  );
};

export default Pastes;
