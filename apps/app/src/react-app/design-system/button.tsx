/** @jsxImportSource react */
import { forwardRef, type ButtonHTMLAttributes } from "react";

export type ButtonVariant = "primary" | "secondary" | "ghost" | "outline" | "danger";

export type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: ButtonVariant;
  /** sm = compact toolbar pill, md = standard (default) */
  size?: "sm" | "md";
};

const base =
  "inline-flex items-center justify-center gap-2 rounded-full font-medium"
  + " transition-colors duration-[var(--ow-duration-base)]"
  + " focus:outline-none focus-visible:ring-2"
  + " focus-visible:ring-[rgba(var(--ow-accent-rgb),0.22)]"
  + " disabled:opacity-50 disabled:cursor-not-allowed";

const sizes: Record<NonNullable<ButtonProps["size"]>, string> = {
  sm: "px-3 py-1.5 text-[12px]",
  md: "px-4 py-2   text-[13px]",
};

const variants: Record<ButtonVariant, string> = {
  /** Dark filled pill — the one primary CTA per surface */
  primary:
    "bg-[var(--ow-accent)] text-white"
    + " hover:bg-[var(--ow-accent-hover)]"
    + " active:bg-[var(--ow-accent-active)]"
    + " shadow-[var(--ow-shadow-sm)]",

  /** White filled pill with soft 1px ring */
  secondary:
    "bg-[var(--ow-surface)] text-[var(--ow-text)]"
    + " ring-1 ring-[var(--ow-border-strong)]"
    + " shadow-[var(--ow-shadow-sm)]"
    + " hover:bg-[var(--ow-hover)]",

  /** No background — toolbar / icon-adjacent text actions */
  ghost:
    "bg-transparent text-[var(--ow-text-muted)]"
    + " hover:text-[var(--ow-text)] hover:bg-[var(--ow-hover)]",

  /** Explicit border — form-adjacent buttons */
  outline:
    "border border-[var(--ow-border)] bg-transparent text-[var(--ow-text)]"
    + " hover:bg-[var(--ow-hover)]",

  /** Destructive */
  danger:
    "bg-red-50 text-red-700 border border-red-200 hover:bg-red-100",
};

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  function Button({ variant = "primary", size = "md", className, type, disabled, ...rest }, ref) {
    return (
      <button
        ref={ref}
        type={type ?? "button"}
        disabled={disabled}
        aria-disabled={disabled}
        className={[base, sizes[size], variants[variant], className]
          .filter(Boolean)
          .join(" ")}
        {...rest}
      />
    );
  },
);
