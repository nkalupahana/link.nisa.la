import { Container } from "@mantine/core";
import { Outlet } from "react-router";

const Admin = () => {
  return (
    <Container>
      <p>bing</p>
      <Outlet />
    </Container>
  );
};

export default Admin;
