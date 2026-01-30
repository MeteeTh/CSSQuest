"use client";

import { useState } from "react";
import { ChevronDown, ChevronUp, Lock, Unlock } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { cn } from "@/lib/utils";
import { getPropertyHint } from "@/lib/css/properties";

interface PropertyHelperProps {
  allowedProperties: string[];
  revealedProperties?: string[];
  className?: string;
}

export function PropertyHelper({
  allowedProperties,
  revealedProperties = [],
  className,
}: PropertyHelperProps) {
  const [isExpanded, setIsExpanded] = useState(true);
  const [selectedProperty, setSelectedProperty] = useState<string | null>(null);

  return (
    <div
      className={cn(
        "bg-[var(--bg-secondary)] border border-[var(--border-primary)] rounded-xl overflow-hidden",
        className,
      )}
    >
      {/* Header */}
      <button
        onClick={() => setIsExpanded(!isExpanded)}
        className="w-full flex items-center justify-between p-3 hover:bg-[var(--bg-tertiary)] transition-colors"
      >
        <div className="flex items-center gap-2">
          <span className="text-sm font-medium text-[var(--text-primary)]">
            คุณสมบัติ CSS ที่ใช้ได้
          </span>
          <span className="text-xs text-[var(--text-muted)] bg-[var(--bg-tertiary)] px-2 py-0.5 rounded-full">
            {allowedProperties.length}
          </span>
        </div>
        {isExpanded ? (
          <ChevronUp size={16} className="text-[var(--text-muted)]" />
        ) : (
          <ChevronDown size={16} className="text-[var(--text-muted)]" />
        )}
      </button>

      {/* Property List */}
      <AnimatePresence>
        {isExpanded && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.2 }}
          >
            <div className="p-3 pt-0 border-t border-[var(--border-secondary)]">
              <div className="flex flex-wrap gap-2 mt-3">
                {allowedProperties.map((prop) => {
                  const isRevealed = revealedProperties.includes(prop);
                  const isSelected = selectedProperty === prop;

                  return (
                    <button
                      key={prop}
                      onClick={() =>
                        setSelectedProperty(isSelected ? null : prop)
                      }
                      className={cn(
                        "property-tag group cursor-pointer",
                        isSelected &&
                          "border-[var(--accent-primary)] bg-purple-500/10",
                        isRevealed && "border-amber-500/50 bg-amber-500/10",
                      )}
                    >
                      {isRevealed ? (
                        <Unlock size={10} className="text-amber-400" />
                      ) : null}
                      <span>{prop}</span>
                    </button>
                  );
                })}
              </div>

              {/* Property Hint */}
              <AnimatePresence>
                {selectedProperty && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    className="mt-3 p-3 bg-[var(--bg-tertiary)] rounded-lg border border-[var(--border-secondary)]"
                  >
                    <p className="text-xs text-[var(--text-secondary)] font-mono">
                      {getPropertyHint(selectedProperty)}
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
