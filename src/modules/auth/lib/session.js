/**
 * Demo session. There is no auth backend, so "logging in" stores the
 * viewer's display details in a cookie (base64url JSON, httpOnly) that the
 * dashboard reads on the server. Swap this for a real session/JWT later and
 * keep the same `getSession()` shape.
 */
export const SESSION_COOKIE = "cs_session";
export const SESSION_MAX_AGE = 60 * 60 * 24 * 7; // a week

const PLANS = ["basic", "standard", "premium"];

/** Keeps only the fields the UI uses, trimmed to sane lengths. */
export function cleanSession({ name, email, plan } = {}) {
  return {
    name:
      String(name || "Guest")
        .trim()
        .slice(0, 40) || "Guest",
    email: String(email || "")
      .trim()
      .slice(0, 120),
    plan: PLANS.includes(plan) ? plan : "standard",
  };
}

export function encodeSession(data) {
  return Buffer.from(JSON.stringify(cleanSession(data))).toString("base64url");
}

export function decodeSession(value) {
  if (!value) return null;
  try {
    return cleanSession(
      JSON.parse(Buffer.from(value, "base64url").toString("utf8")),
    );
  } catch {
    return null;
  }
}

/** "reader.one@example.com" → "Reader" (used when only an email is known). */
export function nameFromEmail(email) {
  const handle = String(email || "")
    .split("@")[0]
    .split(/[._+-]/)[0];
  return handle
    ? handle.charAt(0).toUpperCase() + handle.slice(1).toLowerCase()
    : "Guest";
}
