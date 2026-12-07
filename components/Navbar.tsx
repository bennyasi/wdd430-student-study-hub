
import Link from "next/link";
import { auth } from "@/auth";

export default async function Navbar() {
  const session = await auth();

  if (!session) return null;

  return (
    <nav
      aria-label="Main navigation"
      className="flex flex-wrap items-center justify-between gap-4 border-b border-gray-300 bg-white p-4 text-gray-900"
    >
      <div className="flex flex-wrap items-center gap-4 font-semibold">
        <Link
          href="/dashboard"
          className="text-gray-900 hover:underline focus-visible:outline-2 focus-visible:outline-offset-4"
        >
          Dashboard
        </Link>

        <Link
          href="/notes"
          className="text-gray-900 hover:underline focus-visible:outline-2 focus-visible:outline-offset-4"
        >
          Notes
        </Link>
      </div>
    </nav>
  );
}
