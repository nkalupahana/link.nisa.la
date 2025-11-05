import orm from "~/db";
import { Link } from "~/entities/link";
import type { Route } from "./+types/links";
import {
  Alert,
  Button,
  Group,
  Modal,
  Stack,
  Table,
  TextInput,
} from "@mantine/core";
import { IconPlus, IconEdit, IconTrash } from "@tabler/icons-react";
import { useState } from "react";
import { Form, useFetcher } from "react-router";
import { useOnFetcherSuccess } from "~/hooks";

export const loader = async () => {
  const links = await orm.em.find(Link, {}, { populate: ["visits"] });
  return {
    links: links.map((link) => ({
      id: link.id,
      slug: link.slug,
      url: link.url,
      visits: link.visits.length,
    })),
  };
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
    try {
      await orm.em.persistAndFlush(link);
    } catch (error) {
      if (
        error instanceof Error &&
        error.message.includes("item_slug_unique")
      ) {
        return { error: "Slug already exists" };
      }
      throw error;
    }
  } else if (intent === "edit") {
    const id = formData.get("id") as string;
    const slug = formData.get("slug") as string;
    const url = formData.get("url") as string;

    const link = await orm.em.findOneOrFail(Link, parseInt(id));
    link.slug = slug;
    link.url = url;
    try {
      await orm.em.flush();
    } catch (error) {
      if (
        error instanceof Error &&
        error.message.includes("item_slug_unique")
      ) {
        return {
          error: "Slug already exists",
        };
      }
      throw error;
    }
  } else {
    throw new Error(`Invalid intent: ${intent}`);
  }

  return { error: null };
};

const Links = ({ loaderData }: Route.ComponentProps) => {
  const [opened, setOpened] = useState(false);
  const [editingLink, setEditingLink] = useState<
    (typeof loaderData.links)[number] | null
  >(null);
  const fetcher = useFetcher<typeof action>();
  useOnFetcherSuccess(fetcher, () => {
    if (!fetcher.data?.error) {
      handleClose();
    }
  });

  const handleAdd = () => {
    setEditingLink(null);
    setOpened(true);
    fetcher.unstable_reset();
  };

  const handleEdit = (link: (typeof loaderData.links)[number]) => {
    setEditingLink(link);
    setOpened(true);
    fetcher.unstable_reset();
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
            <Table.Th>Visits</Table.Th>
            <Table.Th>Actions</Table.Th>
          </Table.Tr>
        </Table.Thead>
        <Table.Tbody>
          {loaderData.links.map((link) => (
            <Table.Tr key={link.id}>
              <Table.Td>{link.slug}</Table.Td>
              <Table.Td>{link.url}</Table.Td>
              <Table.Td>{link.visits}</Table.Td>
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
        <fetcher.Form method="post">
          {fetcher.data?.error && (
            <Alert color="red" mb="sm">
              {fetcher.data.error}
            </Alert>
          )}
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
              <Button loading={fetcher.state === "submitting"} type="submit">
                {editingLink ? "Save" : "Add"}
              </Button>
            </Stack>
          </Modal.Body>
        </fetcher.Form>
      </Modal>
    </Group>
  );
};

export default Links;
