"use server";

import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { SESSION_COOKIE, SESSION_MAX_AGE, encodeSession } from "../lib/session";

/** Called by the login / signup forms once their (demo) request succeeds. */
export async function startSession(details) {
  const store = await cookies();
  store.set(SESSION_COOKIE, encodeSession(details), {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: SESSION_MAX_AGE,
  });
}

/** Log out: drop the cookie and go back to the login page. */
export async function endSession() {
  const store = await cookies();
  store.delete(SESSION_COOKIE);
  redirect("/login");
}
