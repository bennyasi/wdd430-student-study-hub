
"use client";

import { useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";

import PageContainer from "@/components/ui/PageContainer";
import PageHeading from "@/components/ui/PageHeading";
import FormField from "@/components/ui/FormField";
import PrimaryButton from "@/components/ui/PrimaryButton";
import FeedbackMessage from "@/components/ui/FeedbackMessage";

interface RegisterResponse {
  message?: string;
  error?: string;
}

export default function RegisterPage() {
  const router = useRouter();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  async function handleRegister(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");
    setIsSubmitting(true);

    try {
      const res = await fetch("/api/auth/register", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          name: name.trim(),
          email: email.trim(),
          password,
        }),
      });

      const data: RegisterResponse = await res
        .json()
        .catch(() => ({}));

      if (!res.ok) {
        setError(data.error || data.message || "Unable to create your account. Please try again.");
        return;
      }

      router.push("/login");
      router.refresh();
    } catch {
      setError("A network error occurred. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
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
        title="Create an Account"
        description="Register to start organizing your study notes."
      />

      <form onSubmit={handleRegister} className="space-y-4">
        <FormField
          id="name"
          name="name"
          label="Full name"
          type="text"
          autoComplete="name"
          required
          maxLength={100}
          value={name}
          onChange={setName}
        />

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
          autoComplete="new-password"
          required
          value={password}
          onChange={setPassword}
        />

        {error && (
          <FeedbackMessage variant="error">
            {error}
          </FeedbackMessage>
        )}

        <PrimaryButton
          type="submit"
          disabled={isSubmitting}
          className="w-full bg-green-800 hover:bg-green-950 focus:outline-green-800"
        >
          {isSubmitting ? "Creating Account..." : "Create Account"}
        </PrimaryButton>
      </form>

      <p className="mt-6 text-center text-gray-700">
        Already have an account?{" "}
        <Link
          href="/login"
          className="font-semibold text-blue-800 underline hover:text-blue-950"
        >
          Login
        </Link>
      </p>
    </PageContainer>
  );
}
