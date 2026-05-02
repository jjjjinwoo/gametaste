import { cn } from "@/lib/utils";
import { ButtonHTMLAttributes, CSSProperties, forwardRef } from "react";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "ghost" | "danger";
  size?: "sm" | "md" | "lg";
  loading?: boolean;
}

const variantStyles: Record<string, CSSProperties> = {
  primary: {
    background: "#ffbb00",
    color: "#0d0d1a",
    border: "2px solid #ffbb00",
  },
  secondary: {
    background: "transparent",
    color: "#00e0ff",
    border: "2px solid #00e0ff",
  },
  ghost: {
    background: "transparent",
    color: "#00e0ff",
    border: "1px solid rgba(0,224,255,0.3)",
  },
  danger: {
    background: "#ff4d4d",
    color: "#ffffff",
    border: "2px solid #ff4d4d",
  },
};

const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  (
    {
      className,
      variant = "primary",
      size = "md",
      loading = false,
      disabled,
      children,
      style,
      ...props
    },
    ref,
  ) => {
    const sizes = {
      sm: "px-3 py-1.5 text-sm",
      md: "px-4 py-2 text-sm",
      lg: "px-6 py-3 text-xs",
    };

    return (
      <button
        ref={ref}
        className={cn(
          "inline-flex items-center justify-center gap-2 font-pixel transition-all focus-visible:outline-none disabled:opacity-50 disabled:cursor-not-allowed",
          sizes[size],
          className,
        )}
        style={{ ...variantStyles[variant], ...style }}
        disabled={disabled || loading}
        {...props}
      >
        {loading && (
          <svg className="w-4 h-4 animate-spin" fill="none" viewBox="0 0 24 24">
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
              d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"
            />
          </svg>
        )}
        {children}
      </button>
    );
  },
);

Button.displayName = "Button";
export default Button;
