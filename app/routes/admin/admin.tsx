import {
  Button,
  Container,
  Group,
  SegmentedControl,
  Space,
  Title,
} from "@mantine/core";
import { useMemo } from "react";
import { Outlet, useNavigate, useLocation } from "react-router";

const Admin = () => {
  const navigate = useNavigate();
  const location = useLocation();

  const currentSegment = useMemo(() => {
    if (location.pathname.includes("/admin/links")) return "Links";
    if (location.pathname.includes("/admin/files")) return "Files";
    if (location.pathname.includes("/admin/pastes")) return "Pastes";
    return "Links";
  }, [location.pathname]);

  const handleSegmentChange = (value: string) => {
    const route = value.toLowerCase();
    navigate(`/admin/${route}`);
  };

  return (
    <Container my="sm">
      <Title order={1}>Admin</Title>
      <Space h="xs" />
      <SegmentedControl
        data={["Links", "Files", "Pastes"]}
        value={currentSegment}
        onChange={handleSegmentChange}
      />
      <Space h="md" />

      <Outlet />
    </Container>
  );
};

export default Admin;
