import type { Route } from "./+types/redirect";

export function loader({ request }: Route.LoaderArgs) {
  const url = new URL(request.url);
  return Response.redirect(`${url.origin}/admin/links`);
}

const Redirect = () => {
  return <p>test</p>;
};

export default Redirect;
