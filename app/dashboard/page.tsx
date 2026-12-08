
import type { Metadata } from "next";
import { auth, signOut } from "@/auth";
import { redirect } from "next/navigation";

export const metadata: Metadata = {
  title: "Dashboard",
  description:
    "View your Student Study Hub account and manage your study activities.",
  openGraph: {
    title: "Dashboard | Student Study Hub",
    description:
      "Access your Student Study Hub account and study activities.",
    type: "website",
  },
};

export default async function DashboardPage() {
  const session = await auth();

  if (!session) {
    redirect("/login");
  }

  return (
    <main className="p-6">
      <div className="flex items-center justify-between border-b border-gray-300 pb-4">
        <h1 className="text-2xl font-bold text-gray-900">
          Welcome {session.user?.name}
        </h1>

        <form
          action={async () => {
            "use server";
            await signOut({ redirectTo: "/" });
          }}
        >
          <button
            type="submit"
            className="rounded bg-red-800 px-4 py-2 font-medium text-white hover:bg-red-900 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gray-900"
          >
            Logout
          </button>
        </form>
      </div>

      <div className="mt-6">
        <p className="text-gray-800">{session.user?.email}</p>
      </div>
    </main>
  );
}
