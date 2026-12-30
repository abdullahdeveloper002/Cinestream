import { AuthShell } from "@/modules/auth";

export default function AuthLayout({ children }) {
  return <AuthShell>{children}</AuthShell>;
}
