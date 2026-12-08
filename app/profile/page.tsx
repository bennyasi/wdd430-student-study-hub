
import type { Metadata } from "next";
import { auth } from "@/auth";
import { sql } from "@/lib/db";
import { redirect } from "next/navigation";
import ProfileForm from "./profile-form";

export const metadata: Metadata = {
  title: "Profile",
  description: "View and update your Student Study Hub profile.",
};

export default async function ProfilePage() {
  const session = await auth();
  const email = session?.user?.email;

  if (!email) {
    redirect("/login");
  }

  const users = await sql`
    SELECT name, email
    FROM users
    WHERE email = ${email}
    LIMIT 1
  `;

  const user = users[0];

  if (!user) {
    redirect("/login");
  }

  return (
    <main className="mx-auto max-w-3xl p-6">
      <h1 className="text-2xl font-bold text-gray-900">
        My Profile
      </h1>

      <p className="mt-2 text-gray-700">
        View and update your account information.
      </p>

      <ProfileForm
        initialName={String(user.name)}
        email={String(user.email)}
      />
    </main>
  );
}
