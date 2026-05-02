import { cn } from "@/lib/utils";
import { CSSProperties } from "react";

interface BadgeProps {
  children: React.ReactNode;
  variant?: "default" | "genre" | "platform" | "rating";
  className?: string;
}

const variantStyles: Record<string, CSSProperties> = {
  default: {
    color: "rgba(0,224,255,0.8)",
    border: "1px solid rgba(0,224,255,0.3)",
  },
  genre: {
    color: "#8a2be2",
    border: "1px solid rgba(138,43,226,0.5)",
    textShadow: "0 0 6px rgba(138,43,226,0.5)",
  },
  platform: {
    color: "#00e0ff",
    border: "1px solid rgba(0,224,255,0.5)",
    textShadow: "0 0 6px rgba(0,224,255,0.4)",
  },
  rating: {
    color: "#ffbb00",
    border: "1px solid rgba(255,187,0,0.5)",
    textShadow: "0 0 6px rgba(255,187,0,0.4)",
  },
};

export default function Badge({
  children,
  variant = "default",
  className,
}: BadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center px-2 py-0.5 font-pixel text-[8px]",
        className,
      )}
      style={{
        background: "rgba(13, 13, 26, 0.8)",
        ...variantStyles[variant],
      }}
    >
      {children}
    </span>
  );
}
