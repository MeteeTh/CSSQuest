"use client";

import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { motion } from "framer-motion";

interface ConfettiPiece {
  id: number;
  x: number;
  y: number;
  rotation: number;
  scale: number;
  color: string;
  delay: number;
}

const COLORS = [
  "#8b5cf6", // Purple
  "#3b82f6", // Blue
  "#10b981", // Green
  "#f59e0b", // Amber
  "#ef4444", // Red
  "#ec4899", // Pink
  "#fbbf24", // Yellow
];

export default function Confetti() {
  const [pieces, setPieces] = useState<ConfettiPiece[]>([]);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);

    // Generate confetti pieces
    const newPieces: ConfettiPiece[] = Array.from({ length: 50 }, (_, i) => ({
      id: i,
      x: Math.random() * 100, // % position
      y: 100 + Math.random() * 20, // Start below viewport
      rotation: Math.random() * 360,
      scale: 0.5 + Math.random() * 0.5,
      color: COLORS[Math.floor(Math.random() * COLORS.length)],
      delay: Math.random() * 0.5,
    }));

    setPieces(newPieces);

    // Cleanup after animation
    const timer = setTimeout(() => {
      setPieces([]);
    }, 4000);

    return () => clearTimeout(timer);
  }, []);

  if (!mounted) return null;

  return createPortal(
    <div
      className="fixed inset-0 pointer-events-none z-[2000] overflow-hidden"
      aria-hidden="true"
    >
      {pieces.map((piece) => (
        <motion.div
          key={piece.id}
          initial={{
            x: `${piece.x}vw`,
            y: `${piece.y}vh`,
            rotate: piece.rotation,
            scale: piece.scale,
          }}
          animate={{
            y: "-20vh",
            rotate: piece.rotation + 720,
            opacity: [1, 1, 0],
          }}
          transition={{
            duration: 3 + Math.random(),
            delay: piece.delay,
            ease: "easeOut",
          }}
          className="absolute"
          style={{
            width: 12,
            height: 12,
          }}
        >
          {/* Confetti shapes */}
          {piece.id % 3 === 0 ? (
            // Square
            <div
              className="w-full h-full rounded-sm"
              style={{ backgroundColor: piece.color }}
            />
          ) : piece.id % 3 === 1 ? (
            // Circle
            <div
              className="w-full h-full rounded-full"
              style={{ backgroundColor: piece.color }}
            />
          ) : (
            // Star
            <svg viewBox="0 0 24 24" fill={piece.color}>
              <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
            </svg>
          )}
        </motion.div>
      ))}
    </div>,
    document.body,
  );
}
