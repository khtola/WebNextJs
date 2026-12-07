import type { InputHTMLAttributes, TextareaHTMLAttributes } from "react";
import { cn } from "@/lib/utils";

type InputProps = InputHTMLAttributes<HTMLInputElement> & {
  label: string;
};

export function Input({ label, id, className, ...props }: InputProps) {
  const inputId = id ?? props.name;

  return (
    <label className="block" htmlFor={inputId}>
      <span className="mb-2 block text-sm text-neutral-700">{label}</span>
      <input
        id={inputId}
        className={cn(
          "w-full rounded-xl border border-black/10 bg-white px-4 py-3 text-[#1c1917] outline-none transition placeholder:text-neutral-400 focus:border-[#9a3412]",
          className,
        )}
        {...props}
      />
    </label>
  );
}

type TextAreaProps = TextareaHTMLAttributes<HTMLTextAreaElement> & {
  label: string;
};

export function TextArea({ label, id, className, ...props }: TextAreaProps) {
  const inputId = id ?? props.name;

  return (
    <label className="block" htmlFor={inputId}>
      <span className="mb-2 block text-sm text-neutral-700">{label}</span>
      <textarea
        id={inputId}
        className={cn(
          "min-h-36 w-full resize-y rounded-xl border border-black/10 bg-white px-4 py-3 text-[#1c1917] outline-none transition placeholder:text-neutral-400 focus:border-[#9a3412]",
          className,
        )}
        {...props}
      />
    </label>
  );
}
