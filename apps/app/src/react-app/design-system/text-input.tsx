/** @jsxImportSource react */
import { forwardRef, type InputHTMLAttributes } from "react";

export type TextInputProps = InputHTMLAttributes<HTMLInputElement> & {
  /** Uppercase eyebrow label rendered above the input */
  label?: string;
  /** Small muted hint below the input — hidden when error is set */
  hint?: string;
  /** Error message — replaces hint, colours border red */
  error?: string;
};

export const TextInput = forwardRef<HTMLInputElement, TextInputProps>(
  function TextInput({ label, hint, error, className, id, ...rest }, ref) {
    const inputId = id ?? (label ? label.toLowerCase().replace(/\s+/g, "-") : undefined);

    return (
      <div className="flex flex-col gap-1">
        {label ? (
          <label
            htmlFor={inputId}
            className="text-[11px] font-medium uppercase tracking-wide text-[var(--ow-text-faint)]"
          >
            {label}
          </label>
        ) : null}

        <input
          ref={ref}
          id={inputId}
          className={[
            "w-full rounded-xl bg-[var(--ow-surface)] px-3 py-2 text-sm",
            "text-[var(--ow-text)] placeholder:text-[var(--ow-text-faint)]",
            "border shadow-[var(--ow-shadow-sm)]",
            "focus:outline-none focus-visible:ring-2",
            "transition-[border-color,box-shadow] duration-[var(--ow-duration-base)]",
            "disabled:cursor-not-allowed disabled:opacity-60",
            error
              ? "border-red-300 focus-visible:ring-red-200/60"
              : "border-[var(--ow-border)] focus-visible:ring-[rgba(var(--ow-accent-rgb),0.16)]",
            className,
          ]
            .filter(Boolean)
            .join(" ")}
          {...rest}
        />

        {(error ?? hint) ? (
          <p className={`text-[11px] leading-5 ${error ? "text-red-600" : "text-[var(--ow-text-faint)]"}`}>
            {error ?? hint}
          </p>
        ) : null}
      </div>
    );
  },
);
