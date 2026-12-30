import { cookies } from "next/headers";
import { SESSION_COOKIE, decodeSession } from "./session";

/** Server-side read for pages and layouts: the viewer, or null when logged out. */
export async function getSession() {
  const store = await cookies();
  return decodeSession(store.get(SESSION_COOKIE)?.value);
}
