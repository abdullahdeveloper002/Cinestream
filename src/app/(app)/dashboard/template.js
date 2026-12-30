import { PageTransition } from "@/modules/dashboard";

export default function DashboardTemplate({ children }) {
  return <PageTransition>{children}</PageTransition>;
}
