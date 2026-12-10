import type { ReactNode } from "react";

interface PageContainerProps {
  children: ReactNode;
  className?: string;
}

export default function PageContainer({
  children,
  className = "",
}: PageContainerProps) {
  return (
    <main
      className={`mx-auto w-full max-w-4xl px-6 py-8 ${className}`}
    >
      {children}
    </main>
  );
}