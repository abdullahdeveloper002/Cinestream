"use client";

import Link from "next/link";
import { startTransition, useActionState, useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { Sparkles } from "lucide-react";
import { AUTH_COPY, PLAN_LABELS } from "../data/auth";
import { validateSignup, wait } from "../lib/validate";
import { startSession } from "../actions/session";
import { AuthField } from "./AuthField";
import { AuthSuccess } from "./AuthSuccess";
import { FormIntro, OrDivider, formItem, formStagger } from "./FormIntro";
import { SocialButtons } from "./SocialButtons";
import { SubmitButton } from "./SubmitButton";

const COPY = AUTH_COPY.signup;
const INITIAL = {
  status: "idle",
  errors: {},
  values: { name: "", email: "" },
};

/** Client-side stand-in for the signup request (see LoginForm). */
async function signupAction(_prev, payload) {
  if (!(payload instanceof FormData)) {
    await wait(900);
    await startSession({ name: "Guest", plan: payload.plan });
    return {
      status: "success",
      errors: {},
      values: { name: "Guest", email: "" },
    };
  }
  const values = {
    name: String(payload.get("name") ?? "").trim(),
    email: String(payload.get("email") ?? "").trim(),
    password: String(payload.get("password") ?? ""),
    plan: String(payload.get("plan") ?? ""),
  };
  const errors = validateSignup(values);
  const kept = { name: values.name, email: values.email };
  if (Object.keys(errors).length)
    return { status: "error", errors, values: kept };
  await wait(1200);
  await startSession({
    name: values.name,
    email: values.email,
    plan: values.plan,
  });
  return { status: "success", errors: {}, values: kept };
}

export function SignupForm({ plan }) {
  const [state, formAction, pending] = useActionState(signupAction, INITIAL);
  const [edited, setEdited] = useState({});
  const planLabel = PLAN_LABELS[plan];
  const router = useRouter();

  useEffect(() => {
    if (state.status !== "success") return undefined;
    router.prefetch("/dashboard");
    const id = setTimeout(() => router.replace("/dashboard"), 1400);
    return () => clearTimeout(id);
  }, [state.status, router]);

  const errorFor = (field) => (edited[field] ? null : state.errors[field]);
  const markEdited = (field) => () =>
    setEdited((e) => (e[field] ? e : { ...e, [field]: true }));

  if (state.status === "success") {
    const first = state.values.name.split(" ")[0];
    return (
      <AuthSuccess
        title={COPY.successTitle}
        text={COPY.successText}
        name={first}
      />
    );
  }

  return (
    <motion.div
      variants={formStagger}
      initial="hidden"
      animate="visible"
      className="space-y-5 short:space-y-3"
    >
      <FormIntro
        title={COPY.title}
        subtitle={COPY.subtitle}
        subtitleClassName="short:hidden"
      />

      {planLabel ? (
        <motion.div
          variants={formItem}
          className="flex items-center justify-between gap-3 rounded-xl border border-fg/[0.08] bg-[var(--field-bg,var(--color-surface))] py-2.5 pl-3 pr-2 short:py-1.5"
        >
          <span className="flex items-center gap-3">
            <span className="flex size-8 items-center justify-center rounded-lg bg-lemon text-ink">
              <Sparkles aria-hidden className="size-4" />
            </span>
            <span className="leading-tight">
              <span className="block text-small font-semibold">
                {planLabel} plan
              </span>
              <span className="block text-caption text-fg/50 short:hidden">
                7 day free trial included
              </span>
            </span>
          </span>
          <Link
            href="/#plans"
            className="rounded-full px-3 py-1.5 text-small font-medium text-accent hover:bg-fg/[0.05] hover:text-fg"
          >
            Change
          </Link>
        </motion.div>
      ) : null}

      <motion.div variants={formItem}>
        <SocialButtons
          disabled={pending}
          onSelect={(provider) =>
            startTransition(() => formAction({ provider, plan }))
          }
        />
      </motion.div>

      <OrDivider />

      <form
        action={formAction}
        onSubmit={() => setEdited({})}
        noValidate
        className="space-y-3.5 short:space-y-2.5"
      >
        <input type="hidden" name="plan" value={plan ?? ""} />
        <motion.div variants={formItem}>
          <AuthField
            label="Full name"
            name="name"
            autoComplete="name"
            placeholder="Your name"
            defaultValue={state.values.name}
            error={errorFor("name")}
            onChange={markEdited("name")}
          />
        </motion.div>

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
            autoComplete="new-password"
            placeholder="At least 8 characters"
            error={errorFor("password")}
            onChange={markEdited("password")}
          />
        </motion.div>

        <motion.div variants={formItem} className="pt-1.5 short:pt-1">
          <SubmitButton pending={pending}>{COPY.submit}</SubmitButton>
          <p className="mt-3 text-center text-caption text-fg/45">
            By continuing you agree to our{" "}
            <Link
              href="/#faq"
              className="hit-area text-fg/70 underline-offset-2 hover:text-accent"
            >
              Terms
            </Link>{" "}
            and{" "}
            <Link
              href="/#faq"
              className="hit-area text-fg/70 underline-offset-2 hover:text-accent"
            >
              Privacy Policy
            </Link>
            .
          </p>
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
  );
}
