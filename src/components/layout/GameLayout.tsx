"use client";

import { ReactNode } from "react";
import { cn } from "@/lib/utils";
import { Home, Settings, BookOpen } from "lucide-react";
import Link from "next/link";
import { Button, Logo } from "@/components/ui";

// ... (interface)
interface GameLayoutProps {
  children: ReactNode;
  levelTitle?: string;
  chapterTitle?: string;
  className?: string;
}

export function GameLayout({
  children,
  levelTitle,
  chapterTitle,
  className,
}: GameLayoutProps) {
  return (
    <div className={cn("h-screen flex flex-col overflow-hidden", className)}>
      {/* Header */}
      <header className="shrink-0 flex items-center justify-between px-3 py-2 sm:px-4 sm:py-3 bg-[var(--bg-secondary)]/80 backdrop-blur-lg border-b border-[var(--border-primary)]">
        {/* Logo & Navigation */}
        <div className="flex items-center gap-2 sm:gap-4">
          <Link href="/" className="flex items-center gap-2 group">
            <Logo size="sm" showText />
          </Link>

          {/* Level Info */}
          {(chapterTitle || levelTitle) && (
            <div className="flex items-center gap-1 sm:gap-2 text-xs sm:text-sm">
              <span className="text-[var(--text-muted)]">/</span>
              {chapterTitle && (
                <span className="text-[var(--text-secondary)] hidden md:inline">
                  {chapterTitle}
                </span>
              )}
              {chapterTitle && levelTitle && (
                <span className="text-[var(--text-muted)] hidden md:inline">
                  /
                </span>
              )}
              {levelTitle && (
                <span className="text-[var(--text-primary)] font-medium truncate max-w-[120px] sm:max-w-none">
                  {levelTitle}
                </span>
              )}
            </div>
          )}
        </div>

        {/* Right Actions */}
        <div className="flex items-center gap-1 sm:gap-2">
          <Link
            href="/chapters"
            className="w-8 h-8 sm:w-9 sm:h-9 flex items-center justify-center rounded-md hover:bg-[var(--bg-tertiary)] transition-colors text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
          >
            <BookOpen size={16} className="sm:w-[18px] sm:h-[18px]" />
          </Link>
          <Link
            href="/settings"
            className="w-8 h-8 sm:w-9 sm:h-9 flex items-center justify-center rounded-md hover:bg-[var(--bg-tertiary)] transition-colors text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
          >
            <Settings size={16} className="sm:w-[18px] sm:h-[18px]" />
          </Link>
          <Link
            href="/"
            className="w-8 h-8 sm:w-9 sm:h-9 flex items-center justify-center rounded-md hover:bg-[var(--bg-tertiary)] transition-colors text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
          >
            <Home size={16} className="sm:w-[18px] sm:h-[18px]" />
          </Link>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 flex flex-col min-h-0 overflow-hidden">
        {children}
      </main>
    </div>
  );
}
