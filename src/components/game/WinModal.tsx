"use client";

import { useEffect, useState, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Trophy,
  Clock,
  Target,
  Sparkles,
  ChevronRight,
  RefreshCw,
  ThumbsUp,
  Star,
} from "lucide-react";
import { Modal, Button, StarRating } from "@/components/ui";
import { cn } from "@/lib/utils";
import { formatTime } from "@/lib/utils";
import type { LevelResult } from "@/types";
import Confetti from "../effects/Confetti";

interface WinModalProps {
  isOpen: boolean;
  result: LevelResult | null;
  onClose: () => void;
  onNextLevel: () => void;
  onRetry: () => void;
}

export function WinModal({
  isOpen,
  result,
  onClose,
  onNextLevel,
  onRetry,
}: WinModalProps) {
  const [showConfetti, setShowConfetti] = useState(false);

  useEffect(() => {
    if (isOpen && result) {
      setShowConfetti(true);
      const timer = setTimeout(() => setShowConfetti(false), 4000);
      return () => clearTimeout(timer);
    }
  }, [isOpen, result]);

  const feedbackContent = useMemo(() => {
    if (!result) return null;

    if (result.stars === 3) {
      return (
        <span className="flex items-center justify-center gap-2">
          สมบูรณ์แบบ! คุณเป็นเทพ CSS!{" "}
          <Trophy size={18} className="text-yellow-500" />
        </span>
      );
    } else if (result.stars === 2) {
      return (
        <span className="flex items-center justify-center gap-2">
          เยี่ยมมาก! ฝึกฝนต่อไปนะ!{" "}
          <ThumbsUp size={18} className="text-blue-500" />
        </span>
      );
    } else {
      return (
        <span className="flex items-center justify-center gap-2">
          ผ่านแล้ว! ลองทำให้ได้ดาวมากขึ้นนะ!{" "}
          <Star size={18} className="text-yellow-400" />
        </span>
      );
    }
  }, [result]);

  if (!result) return null;

  return (
    <>
      {showConfetti && <Confetti />}

      <Modal
        isOpen={isOpen}
        onClose={onClose}
        size="md"
        showCloseButton={false}
        closeOnOverlayClick={false}
      >
        <div className="text-center">
          {/* Trophy Animation */}
          <motion.div
            initial={{ scale: 0, rotate: -45 }}
            animate={{ scale: 1, rotate: 0 }}
            transition={{
              type: "spring",
              stiffness: 200,
              damping: 15,
              delay: 0.2,
            }}
            className="inline-flex items-center justify-center w-20 h-20 mb-6 rounded-full bg-gradient-to-br from-yellow-400 to-amber-500 shadow-lg shadow-amber-500/30"
          >
            <Trophy size={40} className="text-white" />
          </motion.div>

          {/* Title */}
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="text-2xl font-bold text-[var(--text-primary)] mb-2 font-thai"
          >
            ผ่านด่านแล้ว!
          </motion.h2>

          {/* Feedback */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4 }}
            className="text-[var(--text-secondary)] mb-6 font-thai"
          >
            {feedbackContent}
          </motion.div>

          {/* Stars */}
          <motion.div
            initial={{ opacity: 0, scale: 0.5 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.5 }}
            className="flex justify-center mb-8"
          >
            <StarRating rating={result.stars} size="lg" animated />
          </motion.div>

          {/* Stats Grid */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
            className="grid grid-cols-3 gap-4 mb-8"
          >
            {/* Time */}
            <div className="p-4 bg-[var(--bg-tertiary)] rounded-xl">
              <Clock size={20} className="mx-auto mb-2 text-blue-400" />
              <p className="text-lg font-bold text-[var(--text-primary)] font-mono">
                {formatTime(result.time)}
              </p>
              <p className="text-xs text-[var(--text-muted)] font-thai">เวลา</p>
            </div>

            {/* Attempts */}
            <div className="p-4 bg-[var(--bg-tertiary)] rounded-xl">
              <Target size={20} className="mx-auto mb-2 text-purple-400" />
              <p className="text-lg font-bold text-[var(--text-primary)] font-mono">
                {result.attempts}
              </p>
              <p className="text-xs text-[var(--text-muted)] font-thai">
                ครั้งที่ลอง
              </p>
            </div>

            {/* XP */}
            <div className="p-4 bg-[var(--bg-tertiary)] rounded-xl">
              <Sparkles size={20} className="mx-auto mb-2 text-amber-400" />
              <p className="text-lg font-bold text-[var(--text-primary)] font-mono">
                +{result.xpEarned}
              </p>
              <p className="text-xs text-[var(--text-muted)] font-thai">
                ได้รับ XP
              </p>
            </div>
          </motion.div>

          {/* Actions */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.7 }}
            className="flex gap-4 font-thai"
          >
            <Button variant="secondary" onClick={onRetry} className="flex-1">
              <RefreshCw size={18} />
              <span>ลองอีก</span>
            </Button>
            <Button variant="primary" onClick={onNextLevel} className="flex-1">
              <span>ด่านถัดไป</span>
              <ChevronRight size={18} />
            </Button>
          </motion.div>
        </div>
      </Modal>
    </>
  );
}
