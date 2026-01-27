import { Container, Title } from "@mantine/core";

export function meta() {
  return [{ title: "link.nisa.la" }];
}

export default function Home() {
  return (
    <Container px="lg" py="xl">
      <Title>link.nisa.la</Title>
      <p>
        Nothing to see here!
        <br />
        Navigate to the Admin dashboard to manage links.
      </p>
    </Container>
  );
}
