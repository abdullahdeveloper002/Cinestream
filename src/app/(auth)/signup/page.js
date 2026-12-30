import { SignupForm } from "@/modules/auth";

export const metadata = {
  title: "Create your account",
  description:
    "Join CineStream and start your free trial. Series, movies and anime in 4K, on every screen.",
};

/** `/signup?plan=standard` confirms the plan picked on the pricing cards. */
export default async function SignupPage({ searchParams }) {
  const { plan } = await searchParams;
  return <SignupForm plan={typeof plan === "string" ? plan : undefined} />;
}
