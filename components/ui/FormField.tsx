import type { InputHTMLAttributes } from "react";

interface FormFieldProps
  extends Omit<InputHTMLAttributes<HTMLInputElement>, "onChange"> {
  label: string;
  onChange?: (value: string) => void;
}

export default function FormField({
  label,
  id,
  onChange,
  className = "",
  ...inputProps
}: FormFieldProps) {
  return (
    <div className="space-y-1">
      <label
        htmlFor={id}
        className="block font-semibold text-gray-900"
      >
        {label}
      </label>

      <input
        {...inputProps}
        id={id}
        onChange={(event) => onChange?.(event.target.value)}
        className={`w-full rounded border border-gray-500 bg-white p-3 text-gray-900 focus:outline-2 focus:outline-offset-2 focus:outline-blue-800 ${className}`}
      />
    </div>
  );
}