
import type { Metadata } from "next";
import { auth } from "@/auth";
import Navbar from "@/components/Navbar";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "Student Study Hub",
    template: "%s | Student Study Hub",
  },
  description:
    "Create, organize, share, and discover study notes with Student Study Hub.",
  openGraph: {
    title: "Student Study Hub",
    description:
      "Create, organize, share, and discover study notes with Student Study Hub.",
    siteName: "Student Study Hub",
    type: "website",
  },
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const session = await auth();

  return (
    <html lang="en">
      <body>
        {session && <Navbar />}
        <div className="p-4">{children}</div>
      </body>
    </html>
  );
}
