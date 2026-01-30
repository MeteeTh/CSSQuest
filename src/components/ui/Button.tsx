"use client";

import { ButtonHTMLAttributes, forwardRef } from "react";
import { cn } from "@/lib/utils";

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "success" | "ghost" | "danger";
  size?: "sm" | "md" | "lg" | "icon";
  isLoading?: boolean;
}

const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  (
    {
      className,
      variant = "primary",
      size = "md",
      isLoading = false,
      disabled,
      children,
      ...props
    },
    ref,
  ) => {
    const baseStyles = `
      inline-flex items-center justify-center gap-2
      font-semibold rounded-xl
      transition-all duration-300 ease-out
      focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--bg-primary)]
      disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none
      active:scale-[0.98]
    `;

    const variants = {
      primary: `
        bg-gradient-to-r from-violet-600 via-purple-600 to-indigo-600
        text-white shadow-lg shadow-purple-500/30
        hover:shadow-xl hover:shadow-purple-500/40 hover:-translate-y-1 hover:brightness-110
        focus-visible:ring-purple-500
        active:translate-y-0
      `,
      secondary: `
        bg-[var(--bg-tertiary)] text-[var(--text-primary)]
        border border-[var(--border-primary)]
        hover:bg-[var(--bg-hover)] hover:border-purple-500/50 hover:shadow-lg hover:shadow-purple-500/10
        focus-visible:ring-[var(--accent-primary)]
      `,
      success: `
        bg-gradient-to-r from-emerald-500 via-green-500 to-teal-500
        text-white shadow-lg shadow-emerald-500/30
        hover:shadow-xl hover:shadow-emerald-500/40 hover:-translate-y-1 hover:brightness-110
        focus-visible:ring-emerald-500
      `,
      ghost: `
        bg-transparent text-[var(--text-secondary)]
        hover:bg-[var(--bg-tertiary)] hover:text-[var(--text-primary)]
        focus-visible:ring-[var(--accent-primary)]
      `,
      danger: `
        bg-gradient-to-r from-red-500 via-rose-500 to-pink-500
        text-white shadow-lg shadow-red-500/30
        hover:shadow-xl hover:shadow-red-500/40 hover:-translate-y-1 hover:brightness-110
        focus-visible:ring-red-500
      `,
    };

    const sizes = {
      sm: "h-9 px-4 text-sm",
      md: "h-11 px-5 text-sm",
      lg: "h-13 px-8 text-base",
      icon: "h-11 w-11 p-0",
    };

    return (
      <button
        ref={ref}
        disabled={disabled || isLoading}
        className={cn(baseStyles, variants[variant], sizes[size], className)}
        {...props}
      >
        {isLoading ? (
          <>
            <svg
              className="animate-spin h-4 w-4"
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
            >
              <circle
                className="opacity-25"
                cx="12"
                cy="12"
                r="10"
                stroke="currentColor"
                strokeWidth="4"
              />
              <path
                className="opacity-75"
                fill="currentColor"
                d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
              />
            </svg>
            <span>กำลังโหลด...</span>
          </>
        ) : (
          children
        )}
      </button>
    );
  },
);

Button.displayName = "Button";

export { Button };
