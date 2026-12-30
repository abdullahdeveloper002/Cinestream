import { LoginForm } from "@/modules/auth";

export const metadata = {
  title: "Log in",
  description:
    "Log in to CineStream to keep watching your series, movies and anime on every screen.",
};

export default function LoginPage() {
  return <LoginForm />;
}
