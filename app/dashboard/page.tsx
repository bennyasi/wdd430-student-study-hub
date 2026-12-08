
import type { Metadata } from "next";
import { auth, signOut } from "@/auth";
import { redirect } from "next/navigation";
import PageContainer from "@/components/ui/PageContainer";
import PageHeading from "@/components/ui/PageHeading";
import PrimaryButton from "@/components/ui/PrimaryButton";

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
    <PageContainer className="max-w-6xl">
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-gray-300 pb-4">
        <PageHeading
          title={`Welcome ${session.user?.name ?? "Student"}`}
          description={session.user?.email ?? ""}
        />

        <form
          action={async () => {
            "use server";
            await signOut({ redirectTo: "/" });
          }}
        >
          <PrimaryButton
            type="submit"
            className="bg-red-800 hover:bg-red-900 focus:outline-gray-900"
          >
            Logout
          </PrimaryButton>
        </form>
      </div>
    </PageContainer>
  );
}
