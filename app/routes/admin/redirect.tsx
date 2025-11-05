import { redirect } from "react-router";

export function loader() {
  return redirect("/admin/links");
}

const Redirect = () => {
  return null;
};

export default Redirect;
