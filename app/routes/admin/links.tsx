import orm from "~/db";
import { Link } from "~/entities/link";
import type { Route } from "./+types/links";
import { Button, Group, Modal, Stack, Table, TextInput } from "@mantine/core";
import { IconPlus, IconEdit, IconTrash } from "@tabler/icons-react";
import { useState } from "react";
import { Form, redirect } from "react-router";

export const loader = async () => {
  const links = await orm.em.find(Link, {});
  return { links };
};

export const action = async ({ request }: Route.ActionArgs) => {
  const formData = await request.formData();
  const intent = formData.get("intent") as string;

  if (intent === "delete") {
    const id = formData.get("id") as string;

    await orm.em.removeAndFlush(orm.em.getReference(Link, parseInt(id)));
  } else if (intent === "add") {
    const slug = formData.get("slug") as string;
    const url = formData.get("url") as string;

    const link = new Link(slug, url);
    await orm.em.persistAndFlush(link);
  } else if (intent === "edit") {
    const id = formData.get("id") as string;
    const slug = formData.get("slug") as string;
    const url = formData.get("url") as string;

    const link = await orm.em.findOneOrFail(Link, parseInt(id));
    link.slug = slug;
    link.url = url;
    await orm.em.flush();
  } else {
    throw new Error(`Invalid intent: ${intent}`);
  }

  return redirect("/admin/links");
};

const Links = ({ loaderData }: Route.ComponentProps) => {
  const [opened, setOpened] = useState(false);
  const [editingLink, setEditingLink] = useState<
    (typeof loaderData.links)[number] | null
  >(null);

  const handleAdd = () => {
    setEditingLink(null);
    setOpened(true);
  };

  const handleEdit = (link: (typeof loaderData.links)[number]) => {
    setEditingLink(link);
    setOpened(true);
  };

  const handleClose = () => {
    setOpened(false);
    setEditingLink(null);
  };

  return (
    <Group>
      <Button onClick={handleAdd} leftSection={<IconPlus size={16} />}>
        Add Link
      </Button>
      <Table>
        <Table.Thead>
          <Table.Tr>
            <Table.Th>Slug</Table.Th>
            <Table.Th>URL</Table.Th>
            <Table.Th>Actions</Table.Th>
          </Table.Tr>
        </Table.Thead>
        <Table.Tbody>
          {loaderData.links.map((link) => (
            <Table.Tr key={link.id}>
              <Table.Td>{link.slug}</Table.Td>
              <Table.Td>{link.url}</Table.Td>
              <Table.Td>
                <Group gap="xs">
                  <Button onClick={() => handleEdit(link)} size="xs">
                    <IconEdit size={16} />
                  </Button>
                  <Form method="post">
                    <input type="hidden" name="intent" value="delete" />
                    <input type="hidden" name="id" value={link.id} />
                    <Button type="submit" color="red" size="xs">
                      <IconTrash size={16} />
                    </Button>
                  </Form>
                </Group>
              </Table.Td>
            </Table.Tr>
          ))}
        </Table.Tbody>
      </Table>
      <Modal
        title={editingLink ? "Edit Link" : "Add Link"}
        opened={opened}
        onClose={handleClose}
      >
        <Form method="post" onSubmit={handleClose}>
          <input
            type="hidden"
            name="intent"
            value={editingLink ? "edit" : "add"}
          />
          {editingLink && (
            <input type="hidden" name="id" value={editingLink.id} />
          )}
          <Modal.Body>
            <Stack>
              <TextInput
                label="Slug"
                name="slug"
                placeholder="Slug"
                defaultValue={editingLink?.slug || ""}
                required
              />
              <TextInput
                type="url"
                label="URL"
                name="url"
                placeholder="URL"
                defaultValue={editingLink?.url || ""}
                required
              />
              <Button type="submit">{editingLink ? "Save" : "Add"}</Button>
            </Stack>
          </Modal.Body>
        </Form>
      </Modal>
    </Group>
  );
};

export default Links;
