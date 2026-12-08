import type { ReactNode } from "react";

interface FeedbackMessageProps {
  children: ReactNode;
  variant: "success" | "error" | "info";
}

const styles = {
  success: "bg-green-50 text-green-900",
  error: "bg-red-50 text-red-900",
  info: "bg-blue-50 text-blue-900",
};

export default function FeedbackMessage({
  children,
  variant,
}: FeedbackMessageProps) {
  return (
    <p
      role={variant === "error" ? "alert" : "status"}
      className={`rounded p-3 text-sm font-medium ${styles[variant]}`}
    >
      {children}
    </p>
  );
}