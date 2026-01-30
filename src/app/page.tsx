"use client";

import { motion } from "framer-motion";
import {
  Play,
  BookOpen,
  Settings,
  Zap,
  Trophy,
  Code,
  Layers,
  Sparkles,
  Gamepad2,
} from "lucide-react";
import Link from "next/link";
import { Button, Card, CardContent, Logo } from "@/components/ui";
import { useProgressStore } from "@/store/progressStore";

export default function HomePage() {
  const { xp, level, completedLevels } = useProgressStore();

  const completedCount = Object.values(completedLevels).filter(
    (l) => l.completed,
  ).length;
  const totalStars = Object.values(completedLevels).reduce(
    (sum, l) => sum + l.stars,
    0,
  );

  // Floating animations for decorate elements
  const floatingAnimation = {
    y: [0, -20, 0],
    transition: {
      duration: 5,
      repeat: Infinity,
      ease: "easeInOut" as const,
    },
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#0f0f16] overflow-hidden font-thai">
      {/* Animated Background */}
      <div className="fixed inset-0 pointer-events-none">
        {/* Main gradients */}
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(124,58,237,0.15),transparent_60%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_right,rgba(59,130,246,0.1),transparent_60%)]" />

        {/* Floating blobs */}
        <motion.div
          animate={{
            scale: [1, 1.2, 1],
            opacity: [0.3, 0.5, 0.3],
            x: [0, 50, 0],
          }}
          transition={{ duration: 15, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-20 left-10 w-[500px] h-[500px] bg-purple-600/20 rounded-full blur-[120px]"
        />
        <motion.div
          animate={{
            scale: [1, 1.1, 1],
            opacity: [0.2, 0.4, 0.2],
            y: [0, -50, 0],
          }}
          transition={{
            duration: 12,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 2,
          }}
          className="absolute bottom-[-100px] right-[-100px] w-[600px] h-[600px] bg-indigo-600/15 rounded-full blur-[130px]"
        />
        <motion.div
          animate={{
            scale: [1, 1.3, 1],
            opacity: [0.1, 0.3, 0.1],
          }}
          transition={{
            duration: 18,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 5,
          }}
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-pink-500/10 rounded-full blur-[150px]"
        />
      </div>
      {/* Floating Code Elements */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden">
        <motion.div
          animate={floatingAnimation}
          className="absolute top-[15%] left-[15%] text-white/5 rotate-[-12deg]"
        >
          <Code size={120} />
        </motion.div>
        <motion.div
          animate={{ ...floatingAnimation, y: [0, 20, 0] }}
          transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
          className="absolute bottom-[20%] left-[10%] text-white/5 rotate-[15deg]"
        >
          <Layers size={100} />
        </motion.div>
        <motion.div
          animate={{ ...floatingAnimation, y: [0, -25, 0] }}
          transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-[20%] right-[10%] text-white/5 rotate-[10deg]"
        >
          <Sparkles size={90} />
        </motion.div>
      </div>
      {/* Header */}
      <header className="relative z-10 flex items-center justify-between p-6 md:p-8">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
        >
          <Logo size="lg" showText />
        </motion.div>

        <Link href="/settings">
          <Button
            variant="ghost"
            size="icon"
            className="hover:bg-white/5 rounded-xl border border-transparent hover:border-white/10"
          >
            <Settings size={22} className="text-white/70" />
          </Button>
        </Link>
      </header>
      {/* Main Content */}
      <main className="relative z-10 flex-1 flex flex-col items-center justify-center px-6 -mt-10">
        {/* Hero */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="text-center mb-16 relative"
        >
          <div className="relative inline-block">
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ delay: 0.2 }}
              className="absolute -top-12 -right-12 text-yellow-400 rotate-12 hidden md:block"
            >
              <Sparkles size={48} className="animate-pulse" />
            </motion.div>
            <h1 className="text-5xl md:text-7xl lg:text-8xl font-black mb-4 md:mb-6 tracking-tighter">
              <span className="bg-clip-text text-transparent bg-gradient-to-r from-violet-400 via-fuchsia-400 to-pink-400 drop-shadow-[0_0_30px_rgba(168,85,247,0.4)]">
                เรียน CSS
              </span>
            </h1>
          </div>
          <h2 className="text-2xl md:text-4xl font-bold text-white/90 mb-6 md:mb-8 tracking-tight">
            ให้สนุกเหมือนเล่นเกม{" "}
            <span className="inline-block animate-bounce">🎮</span>
          </h2>
          <p className="text-white/70 max-w-xl mx-auto text-base md:text-lg leading-relaxed backdrop-blur-sm bg-black/30 p-4 rounded-xl border border-white/5">
            เรียนรู้ <span className="text-sky-400 font-mono">Flexbox</span>,{" "}
            <span className="text-pink-400 font-mono">Grid</span>, และ{" "}
            <span className="text-emerald-400 font-mono">Animation</span>{" "}
            ผ่านการแก้โจทย์สุดท้าทาย เขียนโค้ดจริง เห็นผลทันที!
          </p>
        </motion.div>

        {/* Play Button */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="mb-16 relative group"
        >
          <div className="absolute inset-0 bg-gradient-to-r from-violet-600 to-pink-600 rounded-2xl blur-xl opacity-50 group-hover:opacity-100 transition-opacity duration-500 animate-pulse" />
          <Link href="/play/1-1">
            <Button
              variant="primary"
              size="lg"
              className="relative px-12 py-8 text-xl md:text-2xl rounded-2xl shadow-2xl shadow-purple-500/40 border-t border-white/20"
            >
              <Play
                size={32}
                className="mr-3 group-hover:fill-white transition-all"
                fill="currentColor"
              />
              <span className="font-bold tracking-wide">เริ่มผจญภัย</span>
            </Button>
          </Link>
        </motion.div>

        {/* Stats & Navigation Container */}
        <div className="w-full max-w-4xl mx-auto grid md:grid-cols-2 gap-8">
          {/* Quick Stats */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.5 }}
            className="bg-white/5 backdrop-blur-xl rounded-2xl p-6 border border-white/10"
          >
            <h3 className="text-lg font-semibold text-white/80 mb-4 flex items-center gap-2">
              <Trophy className="text-yellow-400" size={20} />
              ความคืบหน้าของคุณ
            </h3>
            <div className="grid grid-cols-3 gap-4">
              <div className="text-center p-3 bg-black/20 rounded-xl">
                <p className="text-2xl font-bold text-violet-400 font-mono">
                  {xp}
                </p>
                <p className="text-xs text-white/50 mt-1">XP รวม</p>
              </div>
              <div className="text-center p-3 bg-black/20 rounded-xl">
                <p className="text-2xl font-bold text-emerald-400 font-mono">
                  {completedCount}
                </p>
                <p className="text-xs text-white/50 mt-1">ด่านสำเร็จ</p>
              </div>
              <div className="text-center p-3 bg-black/20 rounded-xl">
                <p className="text-2xl font-bold text-yellow-400 font-mono">
                  {totalStars}
                </p>
                <p className="text-xs text-white/50 mt-1">ดาวสะสม</p>
              </div>
            </div>
          </motion.div>

          {/* Improve Navigation */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.6 }}
            className="flex flex-col gap-4"
          >
            <Link href="/chapters" className="block flex-1">
              <div className="group h-full bg-gradient-to-r from-blue-900/40 to-cyan-900/40 backdrop-blur-md border border-sky-500/20 rounded-2xl p-4 flex items-center gap-4 hover:border-sky-500/50 transition-all cursor-pointer">
                <div className="p-3 bg-blue-500/20 rounded-xl text-sky-400 group-hover:scale-110 transition-transform">
                  <BookOpen size={24} />
                </div>
                <div>
                  <h4 className="text-lg font-bold text-sky-100">
                    บทเรียนทั้งหมด
                  </h4>
                  <p className="text-sm text-sky-200/60">
                    เลือกเล่นตามหัวข้อที่คุณสนใจ
                  </p>
                </div>
                <div className="ml-auto opacity-0 group-hover:opacity-100 transition-opacity transform translate-x-[-10px] group-hover:translate-x-0">
                  <ChevronRight size={20} className="text-sky-400" />
                </div>
              </div>
            </Link>

            <Link href="/sandbox" className="block flex-1">
              <div className="group h-full bg-gradient-to-r from-emerald-900/40 to-teal-900/40 backdrop-blur-md border border-emerald-500/20 rounded-2xl p-4 flex items-center gap-4 hover:border-emerald-500/50 transition-all cursor-pointer">
                <div className="p-3 bg-emerald-500/20 rounded-xl text-emerald-400 group-hover:scale-110 transition-transform">
                  <Code size={24} />
                </div>
                <div>
                  <h4 className="text-lg font-bold text-emerald-100">
                    สนามทดลองโค้ด
                  </h4>
                  <p className="text-sm text-emerald-200/60">
                    พื้นที่ฝึกเขียน CSS อย่างอิสระ
                  </p>
                </div>
                <div className="ml-auto opacity-0 group-hover:opacity-100 transition-opacity transform translate-x-[-10px] group-hover:translate-x-0">
                  <ChevronRight size={20} className="text-emerald-400" />
                </div>
              </div>
            </Link>
          </motion.div>
        </div>
      </main>
      {/* Footer */}
      <footer className="relative z-10 text-center py-8 mt-12 text-sm text-white/30 border-t border-white/5 bg-black/20 backdrop-blur-lg">
        <p>
          เรียน CSS แบบสนุกๆ • สร้างด้วยความรัก 💜 โดย{" "}
          <span className="text-white/60">CSSQuest Team</span>
        </p>
      </footer>
    </div>
  );
}

// Add ChevronRight component locally if needed or import it
import { ChevronRight } from "lucide-react";
