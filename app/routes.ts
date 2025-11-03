import { type RouteConfig, index, route } from "@react-router/dev/routes";

export default [
  index("routes/home.tsx"),
  route("admin", "routes/admin/admin.tsx", [
    index("routes/admin/redirect.tsx"),
    route("links", "routes/admin/links.tsx"),
  ]),
  route("*", "routes/redirect.tsx"),
] satisfies RouteConfig;
