import {
  Group,
  Button,
  Table,
  Modal,
  Alert,
  Stack,
  TextInput,
} from "@mantine/core";
import { IconPlus, IconEdit, IconTrash } from "@tabler/icons-react";
import { useState } from "react";
import { Form, useFetcher } from "react-router";
import { useOnFetcherSuccess } from "~/hooks";
import type { loader as linksLoader } from "~/routes/admin/links";
import type { loader as pastesLoader } from "~/routes/admin/pastes";

type DataType =
  | Awaited<ReturnType<typeof linksLoader>>[number]
  | Awaited<ReturnType<typeof pastesLoader>>[number];

type Props<T extends DataType> = {
  data: T[];
  entity: string;
  propertyName: string;
  getValue: (item: T) => string;
  editorComponent: ({ item }: { item: T | null }) => React.ReactNode;
};

const AdminTable = <T extends DataType>({
  entity,
  data,
  propertyName,
  getValue,
  editorComponent,
}: Props<T>) => {
  const [opened, setOpened] = useState(false);
  const [editingItem, setEditingItem] = useState<T | null>(null);
  const fetcher = useFetcher();
  useOnFetcherSuccess(fetcher, () => {
    if (!fetcher.data?.error) {
      handleClose();
    }
  });

  const handleAdd = () => {
    setEditingItem(null);
    setOpened(true);
    fetcher.unstable_reset();
  };

  const handleEdit = (item: T) => {
    setEditingItem(item);
    setOpened(true);
    fetcher.unstable_reset();
  };

  const handleClose = () => {
    setOpened(false);
    setEditingItem(null);
  };

  return (
    <Group>
      <Button onClick={handleAdd} leftSection={<IconPlus size={16} />}>
        Add {entity}
      </Button>
      <Table>
        <Table.Thead>
          <Table.Tr>
            <Table.Th>Slug</Table.Th>
            <Table.Th>{propertyName}</Table.Th>
            <Table.Th>Visits</Table.Th>
            <Table.Th>Actions</Table.Th>
          </Table.Tr>
        </Table.Thead>
        <Table.Tbody>
          {data.map((item) => (
            <Table.Tr key={item.id}>
              <Table.Td>{item.slug}</Table.Td>
              <Table.Td>{getValue(item)}</Table.Td>
              <Table.Td>{item.visits}</Table.Td>
              <Table.Td>
                <Group gap="xs">
                  <Button onClick={() => handleEdit(item)} size="xs">
                    <IconEdit size={16} />
                  </Button>
                  <Form method="post">
                    <input type="hidden" name="id" value={item.id} />
                    <Button
                      type="submit"
                      name="intent"
                      value="delete"
                      color="red"
                      size="xs"
                    >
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
        title={editingItem ? `Edit ${entity}` : `Add ${entity}`}
        opened={opened}
        onClose={handleClose}
      >
        <fetcher.Form method="post">
          {fetcher.data?.error && (
            <Alert color="red" mb="sm">
              {fetcher.data.error}
            </Alert>
          )}
          {editingItem && (
            <input type="hidden" name="id" value={editingItem.id} />
          )}
          <Modal.Body>
            <Stack>
              <TextInput
                label="Slug"
                name="slug"
                placeholder="Slug"
                defaultValue={editingItem?.slug || ""}
                required
              />
              {editorComponent({ item: editingItem })}
              <Button
                name="intent"
                value={editingItem ? "update" : "create"}
                loading={fetcher.state === "submitting"}
                type="submit"
              >
                {editingItem ? "Save" : "Add"}
              </Button>
            </Stack>
          </Modal.Body>
        </fetcher.Form>
      </Modal>
    </Group>
  );
};

export default AdminTable;
