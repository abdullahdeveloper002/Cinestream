"use client";

import Link from "next/link";
import { startTransition, useActionState, useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowLeft, MailCheck } from "lucide-react";
import { EASE_OUT } from "@/shared/lib/motion";
import { AUTH_COPY } from "../data/auth";
import { validateLogin, wait } from "../lib/validate";
import { nameFromEmail } from "../lib/session";
import { startSession } from "../actions/session";
import { AuthField } from "./AuthField";
import { AuthSuccess } from "./AuthSuccess";
import { FormIntro, OrDivider, formItem, formStagger } from "./FormIntro";
import { SocialButtons } from "./SocialButtons";
import { SubmitButton } from "./SubmitButton";

const COPY = AUTH_COPY.login;
const INITIAL = {
  status: "idle",
  errors: {},
  values: { email: "" },
};

/**
 * No auth backend is wired up, so the actions validate on the client and
 * simulate the round trip, then start a demo session (a cookie set by a
 * Server Function) and the page moves on to the dashboard. Swap `wait()` for
 * a real request and keep the same state shape.
 */
async function loginAction(_prev, payload) {
  if (!(payload instanceof FormData)) {
    await wait(900); // one-tap provider
    await startSession({ name: "Guest" });
    return {
      status: "success",
      errors: {},
      values: { email: "" },
    };
  }
  const values = {
    email: String(payload.get("email") ?? "").trim(),
    password: String(payload.get("password") ?? ""),
  };
  const errors = validateLogin(values);
  const kept = { email: values.email };
  if (Object.keys(errors).length)
    return { status: "error", errors, values: kept };
  await wait(1100);
  await startSession({
    name: nameFromEmail(values.email),
    email: values.email,
  });
  return { status: "success", errors: {}, values: kept };
}

async function resetAction(_prev, formData) {
  const email = String(formData.get("email") ?? "").trim();
  const errors = validateLogin({ email, password: "x" });
  if (errors.email) return { status: "error", errors, email };
  await wait(1000);
  return { status: "sent", errors: {}, email };
}

const swap = {
  initial: { opacity: 0, x: 24 },
  animate: { opacity: 1, x: 0, transition: { duration: 0.45, ease: EASE_OUT } },
  exit: { opacity: 0, x: -24, transition: { duration: 0.25 } },
};

export function LoginForm() {
  const [state, formAction, pending] = useActionState(loginAction, INITIAL);
  const [edited, setEdited] = useState({});
  const [mode, setMode] = useState("login");
  const router = useRouter();

  // brief success beat, then on to the dashboard
  useEffect(() => {
    if (state.status !== "success") return undefined;
    router.prefetch("/dashboard");
    const id = setTimeout(() => router.replace("/dashboard"), 1200);
    return () => clearTimeout(id);
  }, [state.status, router]);

  // an error disappears as soon as its field is edited again
  const errorFor = (field) => (edited[field] ? null : state.errors[field]);
  const markEdited = (field) => () =>
    setEdited((e) => (e[field] ? e : { ...e, [field]: true }));

  if (state.status === "success") {
    return <AuthSuccess title={COPY.successTitle} text={COPY.successText} />;
  }

  return (
    <AnimatePresence mode="wait" initial={false}>
      {mode === "reset" ? (
        <motion.div key="reset" {...swap}>
          <ResetPassword onBack={() => setMode("login")} />
        </motion.div>
      ) : (
        <motion.div key="login" {...swap}>
          <motion.div
            variants={formStagger}
            initial="hidden"
            animate="visible"
            className="space-y-6 short:space-y-4"
          >
            <FormIntro title={COPY.title} subtitle={COPY.subtitle} />

            <motion.div variants={formItem}>
              <SocialButtons
                disabled={pending}
                onSelect={(provider) =>
                  startTransition(() => formAction({ provider }))
                }
              />
            </motion.div>

            <OrDivider />

            <form
              action={formAction}
              onSubmit={() => setEdited({})}
              noValidate
              className="space-y-4 short:space-y-3"
            >
              <motion.div variants={formItem}>
                <AuthField
                  label="Email"
                  name="email"
                  type="email"
                  inputMode="email"
                  autoComplete="email"
                  placeholder="you@example.com"
                  defaultValue={state.values.email}
                  error={errorFor("email")}
                  onChange={markEdited("email")}
                />
              </motion.div>

              <motion.div variants={formItem}>
                <AuthField
                  label="Password"
                  name="password"
                  type="password"
                  autoComplete="current-password"
                  placeholder="Your password"
                  error={errorFor("password")}
                  onChange={markEdited("password")}
                  aside={
                    <button
                      type="button"
                      onClick={() => setMode("reset")}
                      className="hit-area text-small font-medium text-fg/55 hover:text-accent"
                    >
                      Forgot password?
                    </button>
                  }
                />
              </motion.div>

              <motion.div variants={formItem} className="pt-1.5 short:pt-1">
                <SubmitButton pending={pending}>{COPY.submit}</SubmitButton>
              </motion.div>
            </form>

            <motion.p
              variants={formItem}
              className="text-center text-small text-fg/55"
            >
              {COPY.switchPrompt}{" "}
              <Link
                href={COPY.switchHref}
                className="hit-area font-semibold text-accent hover:text-fg"
              >
                {COPY.switchLabel}
              </Link>
            </motion.p>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

function ResetPassword({ onBack }) {
  const [state, formAction, pending] = useActionState(resetAction, {
    status: "idle",
    errors: {},
    email: "",
  });
  const [edited, setEdited] = useState(false);

  return (
    <div className="space-y-6 short:space-y-4">
      <button
        type="button"
        onClick={onBack}
        className="flex items-center gap-2 text-small font-medium text-fg/60 hover:text-fg"
      >
        <ArrowLeft aria-hidden className="size-4" /> Back to log in
      </button>

      {state.status === "sent" ? (
        <div
          role="status"
          className="rounded-3xl border border-fg/[0.08] bg-[var(--field-bg,var(--color-surface))] p-6 text-center"
        >
          <span className="mx-auto flex size-14 items-center justify-center rounded-full bg-tile text-tile-fg">
            <MailCheck aria-hidden className="size-6" />
          </span>
          <h1 className="mt-5 text-heading font-semibold">Check your inbox</h1>
          <p className="mt-2 text-small text-fg/60">
            If an account exists for{" "}
            <span className="font-semibold text-fg">{state.email}</span>, a
            reset link is on its way. It expires in 30 minutes.
          </p>
        </div>
      ) : (
        <>
          <FormIntro
            title="Reset your password"
            subtitle="Enter the email you signed up with and we'll send you a reset link."
          />
          <form
            action={formAction}
            onSubmit={() => setEdited(false)}
            noValidate
            className="space-y-4 short:space-y-3"
          >
            <AuthField
              label="Email"
              name="email"
              type="email"
              inputMode="email"
              autoComplete="email"
              placeholder="you@example.com"
              defaultValue={state.email}
              error={edited ? null : state.errors.email}
              onChange={() => setEdited(true)}
            />
            <SubmitButton pending={pending}>Send reset link</SubmitButton>
          </form>
        </>
      )}
    </div>
  );
}
