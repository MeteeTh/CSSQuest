"use client";

import { Star } from "lucide-react";
import { cn } from "@/lib/utils";
import { motion } from "framer-motion";

interface StarRatingProps {
  rating: number;
  maxRating?: number;
  size?: "sm" | "md" | "lg";
  animated?: boolean;
  className?: string;
}

export function StarRating({
  rating,
  maxRating = 3,
  size = "md",
  animated = false,
  className,
}: StarRatingProps) {
  const sizes = {
    sm: 16,
    md: 24,
    lg: 32,
  };

  const starSize = sizes[size];

  return (
    <div className={cn("flex items-center gap-1", className)}>
      {Array.from({ length: maxRating }, (_, i) => {
        const isFilled = i < rating;

        if (animated) {
          return (
            <motion.div
              key={i}
              initial={{ scale: 0, rotate: -45 }}
              animate={{ scale: 1, rotate: 0 }}
              transition={{
                delay: i * 0.15,
                duration: 0.4,
                type: "spring",
                stiffness: 200,
              }}
            >
              <Star
                size={starSize}
                className={cn(
                  "transition-all duration-300",
                  isFilled
                    ? "fill-yellow-400 text-yellow-400 drop-shadow-[0_0_8px_rgba(250,204,21,0.5)]"
                    : "text-zinc-600",
                )}
              />
            </motion.div>
          );
        }

        return (
          <Star
            key={i}
            size={starSize}
            className={cn(
              "transition-all duration-300",
              isFilled
                ? "fill-yellow-400 text-yellow-400 drop-shadow-[0_0_8px_rgba(250,204,21,0.5)]"
                : "text-zinc-600",
            )}
          />
        );
      })}
    </div>
  );
}
