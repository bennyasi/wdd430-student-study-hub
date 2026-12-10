
"use client";

import { useState, type FormEvent } from "react";

import FormField from "@/components/ui/FormField";
import PrimaryButton from "@/components/ui/PrimaryButton";
import FeedbackMessage from "@/components/ui/FeedbackMessage";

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
      <FormField
        id="profile-name"
        name="name"
        label="Name"
        type="text"
        value={name}
        onChange={setName}
        maxLength={100}
        required
      />

      <div>
        <FormField
          id="profile-email"
          name="email"
          label="Email"
          type="email"
          value={email}
          readOnly
          className="bg-gray-100 text-gray-700"
        />
        <p className="mt-1 text-sm text-gray-600">
          Your account email cannot be changed here.
        </p>
      </div>

      {error && (
        <FeedbackMessage variant="error">
          {error}
        </FeedbackMessage>
      )}

      {message && (
        <FeedbackMessage variant="success">
          {message}
        </FeedbackMessage>
      )}

      <PrimaryButton type="submit" disabled={isSaving}>
        {isSaving ? "Saving..." : "Update Profile"}
      </PrimaryButton>
    </form>
  );
}
