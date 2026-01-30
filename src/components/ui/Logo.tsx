import { cn } from "@/lib/utils";
import { Gamepad2 } from "lucide-react";

interface LogoProps {
  className?: string;
  size?: "sm" | "md" | "lg";
  showText?: boolean;
}

export function Logo({ className, size = "md", showText = false }: LogoProps) {
  const sizeClasses = {
    sm: "w-8 h-8 rounded-lg",
    md: "w-10 h-10 rounded-xl",
    lg: "w-10 h-10 md:w-12 md:h-12 rounded-xl",
  };

  const iconSizes = {
    sm: 18,
    md: 20,
    lg: 24,
  };

  return (
    <div className={cn("flex items-center gap-3", className)}>
      <div
        className={cn(
          "bg-gradient-to-br from-violet-600 to-indigo-600 flex items-center justify-center shadow-lg shadow-violet-500/25 border border-white/10 group relative overflow-hidden",
          sizeClasses[size],
        )}
      >
        <div className="absolute inset-0 bg-white/20 -translate-y-full group-hover:translate-y-0 transition-transform duration-300" />
        <Gamepad2 className="text-white relative z-10" size={iconSizes[size]} />
      </div>
      {showText && (
        <span
          className={cn(
            "font-bold bg-clip-text text-transparent bg-gradient-to-r from-white to-white/70 tracking-tight",
            size === "sm" ? "text-lg" : "text-xl md:text-2xl",
          )}
        >
          CSSQuest
        </span>
      )}
    </div>
  );
}
