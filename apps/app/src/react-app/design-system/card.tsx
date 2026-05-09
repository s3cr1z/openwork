/** @jsxImportSource react */
import { forwardRef, type HTMLAttributes } from "react";
import type React from "react";

export type CardVariant = "flat" | "shell";

export type CardProps = HTMLAttributes<HTMLDivElement> & {
  /**
   * flat  — 1px border, no shadow, white surface. Default.
   *         Use inside modals, settings panels, inline lists.
   *
   * shell — soft background, larger radius, gentle shadow.
   *         Use for modal outer shells and feature callouts.
   */
  variant?: CardVariant;
  /**
   * Renders as a <button> with hover/active/focus states.
   * Pass onClick to trigger the action.
   */
  interactive?: boolean;
};

const base =
  "transition-[box-shadow,background-color] duration-[var(--ow-duration-base)]";

const variantClasses: Record<CardVariant, string> = {
  flat:
    "rounded-[var(--ow-radius-xl)] border border-[var(--ow-border)]"
    + " bg-[var(--ow-surface)] p-5",
  shell:
    "rounded-[var(--ow-radius-2xl)] border border-[var(--ow-border)]"
    + " bg-[var(--ow-surface-soft)] p-5"
    + " shadow-[var(--ow-shadow-md)]",
};

const interactiveClasses =
  "cursor-pointer"
  + " hover:shadow-[var(--ow-shadow-md)] active:shadow-[var(--ow-shadow-sm)]"
  + " focus:outline-none focus-visible:ring-2"
  + " focus-visible:ring-[rgba(var(--ow-accent-rgb),0.18)]";

export const Card = forwardRef<HTMLDivElement, CardProps>(
  function Card({ variant = "flat", interactive = false, className, ...rest }, ref) {
    if (interactive) {
      const { onClick, onKeyDown, ...divRest } = rest as HTMLAttributes<HTMLButtonElement> & typeof rest;
      return (
        <button
          type="button"
          ref={ref as React.Ref<HTMLButtonElement>}
          onClick={onClick as React.MouseEventHandler<HTMLButtonElement>}
          className={[base, variantClasses[variant], interactiveClasses, className]
            .filter(Boolean)
            .join(" ")}
          {...(divRest as HTMLAttributes<HTMLButtonElement>)}
        />
      );
    }

    return (
      <div
        ref={ref}
        className={[base, variantClasses[variant], className].filter(Boolean).join(" ")}
        {...rest}
      />
    );
  },
);
