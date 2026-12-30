import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import {
  DashboardShell,
  SIDEBAR_COLLAPSED,
  SIDEBAR_COOKIE,
  VIEW_COOKIE,
  readViewMode,
} from "@/modules/dashboard";
import { getSession } from "@/modules/auth/lib/getSession";

/**
 * Every /dashboard page shares this frame (sidebar, top bar, tab bar), so it
 * persists across navigation. Without a session cookie, send the visitor to
 * log in. The sidebar and view cookies let the first paint use the remembered
 * width and grid / list layout.
 */
export default async function DashboardLayout({ children }) {
  const user = await getSession();
  if (!user) redirect("/login");
  const jar = await cookies();
  const collapsed = jar.get(SIDEBAR_COOKIE)?.value === SIDEBAR_COLLAPSED;
  const view = readViewMode(jar.get(VIEW_COOKIE)?.value);

  return (
    <DashboardShell
      user={user}
      initialCollapsed={collapsed}
      initialView={view}
    >
      {children}
    </DashboardShell>
  );
}
