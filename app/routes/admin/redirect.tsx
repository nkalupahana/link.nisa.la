import { redirect } from "react-router";
import type { Route } from "./+types/redirect";

export function loader() {
  return redirect("/admin/links");
}

const Redirect = () => {
  return null;
};

export default Redirect;
