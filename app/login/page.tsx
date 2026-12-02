import type { Metadata } from "next";
import LoginForm from "./login-form";

export const metadata: Metadata = {
  title: "Login",
  description:
    "Sign in to Student Study Hub to organize, manage, and access your study notes.",
  openGraph: {
    title: "Login | Student Study Hub",
    description:
      "Sign in to manage your study materials with Student Study Hub.",
    type: "website",
  },
};

export default function LoginPage() {
  return <LoginForm />;
}