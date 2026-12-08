
"use client";

import { signIn } from "next-auth/react";
import { useState } from "react";
import Link from "next/link";
import PageContainer from "@/components/ui/PageContainer";
import PageHeading from "@/components/ui/PageHeading";
import FormField from "@/components/ui/FormField";
import PrimaryButton from "@/components/ui/PrimaryButton";

export default function LoginForm() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  async function handleLogin(
    event: React.FormEvent<HTMLFormElement>,
  ) {
    event.preventDefault();

    await signIn("credentials", {
      email,
      password,
      callbackUrl: "/dashboard",
    });
  }

  return (
    <PageContainer className="max-w-md">
      <div className="mb-6">
        <Link
          href="/"
          className="font-semibold text-blue-800 underline hover:text-blue-950"
        >
          Back to Home
        </Link>
      </div>

      <PageHeading
        title="Login"
        description="Sign in to access your study hub."
      />

      <form onSubmit={handleLogin} className="space-y-4">
        <FormField
          id="email"
          name="email"
          label="Email address"
          type="email"
          autoComplete="email"
          required
          value={email}
          onChange={setEmail}
        />

        <FormField
          id="password"
          name="password"
          label="Password"
          type="password"
          autoComplete="current-password"
          required
          value={password}
          onChange={setPassword}
        />

        <PrimaryButton type="submit" className="mt-2 w-full">
          Login
        </PrimaryButton>
      </form>

      <div className="mt-6 text-center">
        <p className="text-gray-700">
          Don&apos;t have an account?
        </p>

        <Link
          href="/register"
          className="mt-3 inline-block rounded bg-green-800 px-5 py-2 font-semibold text-white hover:bg-green-950 focus:outline-2 focus:outline-offset-2 focus:outline-green-800"
        >
          Register
        </Link>
      </div>
    </PageContainer>
  );
}
