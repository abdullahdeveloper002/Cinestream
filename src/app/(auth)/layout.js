import { redirect } from "next/navigation";
import { AuthShell } from "@/modules/auth";
import { getSession } from "@/modules/auth/lib/getSession";

/** Already signed in? Skip the forms and go straight to the dashboard. */
export default async function AuthLayout({ children }) {
  if (await getSession()) redirect("/dashboard");
  return <AuthShell>{children}</AuthShell>;
}
