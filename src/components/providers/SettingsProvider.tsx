"use client";

import { useProgressStore } from "@/store/progressStore";
import { MotionConfig } from "framer-motion";
import { useEffect } from "react";

export function SettingsProvider({ children }: { children: React.ReactNode }) {
  const { settings } = useProgressStore();

  // You could also add a class to body based on theme if the app supported global light/dark mode switching via this setting
  // But standard Next.js themes usually use next-themes.
  // Since the user asked for settings to work, lets assume the editor theme *only* affects the editor for now
  // as the rest of the UI seems hardcoded to dark mode colors.

  return (
    <MotionConfig reducedMotion={settings.reducedMotion ? "always" : "user"}>
      {children}
    </MotionConfig>
  );
}
