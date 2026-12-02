"use client";

import { signIn } from "next-auth/react";
import { useState } from "react";
import Link from "next/link";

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
    <main className="mx-auto max-w-md p-6">
      <div className="mb-6">
        <Link
          href="/"
          className="font-semibold text-blue-800 underline hover:text-blue-950"
        >
          &larr; Back to Home
        </Link>
      </div>

      <h1 className="text-2xl font-bold">Login</h1>

      <form onSubmit={handleLogin}>
        <div className="mt-4">
          <label
            htmlFor="email"
            className="mb-1 block font-semibold"
          >
            Email address
          </label>

          <input
            id="email"
            name="email"
            type="email"
            autoComplete="email"
            required
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            className="w-full rounded border border-gray-500 bg-white p-3 text-gray-900 focus:outline-2 focus:outline-blue-800"
          />
        </div>

        <div className="mt-4">
          <label
            htmlFor="password"
            className="mb-1 block font-semibold"
          >
            Password
          </label>

          <input
            id="password"
            name="password"
            type="password"
            autoComplete="current-password"
            required
            value={password}
            onChange={(event) => setPassword(event.target.value)}
            className="w-full rounded border border-gray-500 bg-white p-3 text-gray-900 focus:outline-2 focus:outline-blue-800"
          />
        </div>

        <button
          type="submit"
          className="mt-5 w-full rounded bg-blue-800 p-3 font-semibold text-white hover:bg-blue-950 focus:outline-2 focus:outline-offset-2 focus:outline-blue-800"
        >
          Login
        </button>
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
    </main>
  );
}