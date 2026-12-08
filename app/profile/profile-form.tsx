
"use client";

import { useState, type FormEvent } from "react";

interface ProfileFormProps {
  initialName: string;
  email: string;
}

interface ProfileResponse {
  message?: string;
  error?: string;
  user?: {
    name: string;
    email: string;
  };
}

export default function ProfileForm({
  initialName,
  email,
}: ProfileFormProps) {
  const [name, setName] = useState(initialName);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [isSaving, setIsSaving] = useState(false);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setMessage("");
    setError("");

    if (!name.trim()) {
      setError("Please enter your name.");
      return;
    }

    setIsSaving(true);

    try {
      const response = await fetch("/api/profile", {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ name: name.trim() }),
      });

      const data: ProfileResponse = await response.json();

      if (!response.ok) {
        setError(data.error || "Unable to update your profile.");
        return;
      }

      setName(data.user?.name ?? name.trim());
      setMessage(data.message || "Profile updated successfully.");
    } catch {
      setError("A network error occurred. Please try again.");
    } finally {
      setIsSaving(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="mt-6 max-w-md space-y-4">
      <div>
        <label htmlFor="profile-name" className="mb-1 block font-medium">
          Name
        </label>
        <input
          id="profile-name"
          type="text"
          value={name}
          onChange={(event) => setName(event.target.value)}
          maxLength={100}
          required
          className="w-full rounded border border-gray-400 p-3 text-gray-900"
        />
      </div>

      <div>
        <label htmlFor="profile-email" className="mb-1 block font-medium">
          Email
        </label>
        <input
          id="profile-email"
          type="email"
          value={email}
          readOnly
          className="w-full rounded border border-gray-400 bg-gray-100 p-3 text-gray-700"
        />
        <p className="mt-1 text-sm text-gray-600">
          Your account email cannot be changed here.
        </p>
      </div>

      {error && (
        <p role="alert" className="text-sm font-medium text-red-700">
          {error}
        </p>
      )}

      {message && (
        <p role="status" className="text-sm font-medium text-green-700">
          {message}
        </p>
      )}

      <button
        type="submit"
        disabled={isSaving}
        className="rounded bg-blue-700 px-5 py-3 font-medium text-white hover:bg-blue-800 disabled:opacity-60"
      >
        {isSaving ? "Saving..." : "Update Profile"}
      </button>
    </form>
  );
}
