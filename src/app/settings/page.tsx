"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import {
  ArrowLeft,
  Volume2,
  VolumeX,
  Music,
  Type,
  Palette,
  RotateCcw,
} from "lucide-react";
import Link from "next/link";
import { Button, Card } from "@/components/ui";
import { useProgressStore } from "@/store/progressStore";
import { cn } from "@/lib/utils";

import { useRouter } from "next/navigation";
// ... imports

export default function SettingsPage() {
  const router = useRouter();
  const { settings, updateSettings, resetProgress } = useProgressStore();
  const [showResetConfirm, setShowResetConfirm] = useState(false);

  const editorThemes = [
    { id: "vs-dark", name: "Dark", color: "#1e1e1e" },
    { id: "vs-light", name: "Light", color: "#ffffff" },
    { id: "synthwave", name: "Synthwave", color: "#2b213a" },
  ];

  const fontSizes = [12, 14, 16, 18, 20];

  return (
    <div className="min-h-screen bg-[var(--bg-primary)]">
      {/* Header */}
      <header className="sticky top-0 z-50 flex items-center gap-4 p-4 bg-[var(--bg-secondary)]/80 backdrop-blur-lg border-b border-[var(--border-primary)]">
        <Button variant="ghost" size="icon" onClick={() => router.back()}>
          <ArrowLeft size={20} />
        </Button>
        <h1 className="text-xl font-bold text-[var(--text-primary)]">
          Settings
        </h1>
      </header>

      <main className="max-w-2xl mx-auto p-6 space-y-6">
        {/* Audio Settings */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <h2 className="text-sm font-medium text-[var(--text-muted)] uppercase tracking-wider mb-4">
            Audio
          </h2>
          <Card className="space-y-4">
            {/* Sound Effects */}
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                {settings.soundEnabled ? (
                  <Volume2 size={20} className="text-[var(--text-secondary)]" />
                ) : (
                  <VolumeX size={20} className="text-[var(--text-muted)]" />
                )}
                <div>
                  <p className="font-medium text-[var(--text-primary)]">
                    Sound Effects
                  </p>
                  <p className="text-sm text-[var(--text-muted)]">
                    UI clicks, success sounds
                  </p>
                </div>
              </div>
              <button
                onClick={() =>
                  updateSettings({ soundEnabled: !settings.soundEnabled })
                }
                className={cn(
                  "w-12 h-7 rounded-full transition-colors relative",
                  settings.soundEnabled ? "bg-purple-500" : "bg-zinc-700",
                )}
              >
                <div
                  className={cn(
                    "absolute top-1 w-5 h-5 rounded-full bg-white transition-transform",
                    settings.soundEnabled ? "left-6" : "left-1",
                  )}
                />
              </button>
            </div>

            {/* Volume Slider */}
            {settings.soundEnabled && (
              <div className="pl-8">
                <input
                  type="range"
                  min="0"
                  max="1"
                  step="0.1"
                  value={settings.soundVolume}
                  onChange={(e) =>
                    updateSettings({ soundVolume: parseFloat(e.target.value) })
                  }
                  className="w-full accent-purple-500"
                />
              </div>
            )}

            <div className="border-t border-[var(--border-secondary)]" />

            {/* Music */}
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <Music
                  size={20}
                  className={
                    settings.musicEnabled
                      ? "text-[var(--text-secondary)]"
                      : "text-[var(--text-muted)]"
                  }
                />
                <div>
                  <p className="font-medium text-[var(--text-primary)]">
                    Background Music
                  </p>
                  <p className="text-sm text-[var(--text-muted)]">
                    Ambient game music
                  </p>
                </div>
              </div>
              <button
                onClick={() =>
                  updateSettings({ musicEnabled: !settings.musicEnabled })
                }
                className={cn(
                  "w-12 h-7 rounded-full transition-colors relative",
                  settings.musicEnabled ? "bg-purple-500" : "bg-zinc-700",
                )}
              >
                <div
                  className={cn(
                    "absolute top-1 w-5 h-5 rounded-full bg-white transition-transform",
                    settings.musicEnabled ? "left-6" : "left-1",
                  )}
                />
              </button>
            </div>

            {settings.musicEnabled && (
              <div className="pl-8">
                <input
                  type="range"
                  min="0"
                  max="1"
                  step="0.1"
                  value={settings.musicVolume}
                  onChange={(e) =>
                    updateSettings({ musicVolume: parseFloat(e.target.value) })
                  }
                  className="w-full accent-purple-500"
                />
              </div>
            )}
          </Card>
        </motion.div>

        {/* Editor Settings */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
        >
          <h2 className="text-sm font-medium text-[var(--text-muted)] uppercase tracking-wider mb-4">
            Code Editor
          </h2>
          <Card className="space-y-4">
            {/* Font Size */}
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <Type size={20} className="text-[var(--text-secondary)]" />
                <div>
                  <p className="font-medium text-[var(--text-primary)]">
                    Font Size
                  </p>
                  <p className="text-sm text-[var(--text-muted)]">
                    Editor text size
                  </p>
                </div>
              </div>
              <div className="flex gap-2">
                {fontSizes.map((size) => (
                  <button
                    key={size}
                    onClick={() => updateSettings({ fontSize: size })}
                    className={cn(
                      "w-10 h-10 rounded-lg text-sm font-medium transition-all",
                      settings.fontSize === size
                        ? "bg-purple-500 text-white"
                        : "bg-[var(--bg-tertiary)] text-[var(--text-secondary)] hover:bg-[var(--bg-hover)]",
                    )}
                  >
                    {size}
                  </button>
                ))}
              </div>
            </div>

            <div className="border-t border-[var(--border-secondary)]" />

            {/* Theme */}
            <div>
              <div className="flex items-center gap-3 mb-3">
                <Palette size={20} className="text-[var(--text-secondary)]" />
                <div>
                  <p className="font-medium text-[var(--text-primary)]">
                    Editor Theme
                  </p>
                  <p className="text-sm text-[var(--text-muted)]">
                    Color scheme
                  </p>
                </div>
              </div>
              <div className="grid grid-cols-3 gap-3 ml-8">
                {editorThemes.map((theme) => (
                  <button
                    key={theme.id}
                    onClick={() => updateSettings({ editorTheme: theme.id })}
                    className={cn(
                      "p-3 rounded-lg border-2 transition-all",
                      settings.editorTheme === theme.id
                        ? "border-purple-500"
                        : "border-transparent hover:border-[var(--border-accent)]",
                    )}
                  >
                    <div
                      className="w-full h-8 rounded mb-2"
                      style={{ background: theme.color }}
                    />
                    <p className="text-sm text-[var(--text-secondary)]">
                      {theme.name}
                    </p>
                  </button>
                ))}
              </div>
            </div>
          </Card>
        </motion.div>

        {/* Accessibility */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          <h2 className="text-sm font-medium text-[var(--text-muted)] uppercase tracking-wider mb-4">
            Accessibility
          </h2>
          <Card>
            <div className="flex items-center justify-between">
              <div>
                <p className="font-medium text-[var(--text-primary)]">
                  Reduced Motion
                </p>
                <p className="text-sm text-[var(--text-muted)]">
                  Minimize animations
                </p>
              </div>
              <button
                onClick={() =>
                  updateSettings({ reducedMotion: !settings.reducedMotion })
                }
                className={cn(
                  "w-12 h-7 rounded-full transition-colors relative",
                  settings.reducedMotion ? "bg-purple-500" : "bg-zinc-700",
                )}
              >
                <div
                  className={cn(
                    "absolute top-1 w-5 h-5 rounded-full bg-white transition-transform",
                    settings.reducedMotion ? "left-6" : "left-1",
                  )}
                />
              </button>
            </div>
          </Card>
        </motion.div>

        {/* Danger Zone */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
        >
          <h2 className="text-sm font-medium text-red-400 uppercase tracking-wider mb-4">
            Danger Zone
          </h2>
          <Card className="border-red-500/30">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <RotateCcw size={20} className="text-red-400" />
                <div>
                  <p className="font-medium text-[var(--text-primary)]">
                    Reset Progress
                  </p>
                  <p className="text-sm text-[var(--text-muted)]">
                    Delete all game progress
                  </p>
                </div>
              </div>
              {showResetConfirm ? (
                <div className="flex gap-2">
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => setShowResetConfirm(false)}
                  >
                    Cancel
                  </Button>
                  <Button
                    variant="danger"
                    size="sm"
                    onClick={() => {
                      resetProgress();
                      setShowResetConfirm(false);
                    }}
                  >
                    Confirm Reset
                  </Button>
                </div>
              ) : (
                <Button
                  variant="danger"
                  size="sm"
                  onClick={() => setShowResetConfirm(true)}
                >
                  Reset
                </Button>
              )}
            </div>
          </Card>
        </motion.div>
      </main>
    </div>
  );
}
