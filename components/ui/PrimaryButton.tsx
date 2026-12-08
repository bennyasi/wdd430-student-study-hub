
import type { ButtonHTMLAttributes } from "react";

type PrimaryButtonProps = ButtonHTMLAttributes<HTMLButtonElement>;

export default function PrimaryButton({
  children,
  type = "button",
  className = "",
  ...buttonProps
}: PrimaryButtonProps) {
  return (
    <button
      {...buttonProps}
      type={type}
      className={`rounded bg-blue-800 px-5 py-3 font-semibold text-white hover:bg-blue-950 focus:outline-2 focus:outline-offset-2 focus:outline-blue-800 disabled:cursor-not-allowed disabled:opacity-60 ${className}`}
    >
      {children}
    </button>
  );
}
