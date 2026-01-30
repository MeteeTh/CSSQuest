"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { ArrowLeft, Play } from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui";
import { CodeEditor } from "@/components/game";
import { cn } from "@/lib/utils";

const SANDBOX_HTML = `
<div class="sandbox-scene">
  <div class="container">
    <div class="box box-1">1</div>
    <div class="box box-2">2</div>
    <div class="box box-3">3</div>
  </div>
</div>
`;

const SANDBOX_BASE_CSS = `
.sandbox-scene {
  width: 100%;
  height: 100%;
  display: flex;
  justify-content: center;
  align-items: center;
  background: linear-gradient(135deg, #1a1a2e 0%, #16213e 100%);
  padding: 20px;
}

.container {
  background: rgba(255, 255, 255, 0.05);
  border: 2px dashed rgba(255, 255, 255, 0.2);
  border-radius: 16px;
  padding: 20px;
  min-width: 300px;
  min-height: 200px;
}

.box {
  width: 60px;
  height: 60px;
  border-radius: 8px;
  display: flex;
  justify-content: center;
  align-items: center;
  font-weight: bold;
  font-size: 18px;
  color: white;
  transition: all 0.3s ease;
}

.box-1 {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
}

.box-2 {
  background: linear-gradient(135deg, #f093fb 0%, #f5576c 100%);
}

.box-3 {
  background: linear-gradient(135deg, #4facfe 0%, #00f2fe 100%);
}
`;

const SANDBOX_STARTER = `.container {
  /* Try adding flexbox properties here! */
  display: flex;
  gap: 10px;
}
`;

export default function SandboxPage() {
  const [css, setCSS] = useState(SANDBOX_STARTER);
  const [appliedCSS, setAppliedCSS] = useState(SANDBOX_STARTER);

  const handleRun = () => {
    setAppliedCSS(css);
  };

  const handleReset = () => {
    setCSS(SANDBOX_STARTER);
    setAppliedCSS(SANDBOX_STARTER);
  };

  return (
    <div className="min-h-screen flex flex-col bg-[var(--bg-primary)]">
      {/* Header */}
      <header className="sticky top-0 z-50 flex items-center justify-between p-4 bg-[var(--bg-secondary)]/80 backdrop-blur-lg border-b border-[var(--border-primary)]">
        <div className="flex items-center gap-4">
          <Link href="/">
            <Button variant="ghost" size="icon">
              <ArrowLeft size={20} />
            </Button>
          </Link>
          <h1 className="text-xl font-bold text-[var(--text-primary)]">
            Sandbox
          </h1>
        </div>

        <p className="text-sm text-[var(--text-muted)]">
          Free practice mode - experiment with CSS!
        </p>
      </header>

      {/* Main Content */}
      <main className="flex-1 flex flex-col lg:flex-row overflow-hidden">
        {/* Editor Panel */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="flex-1 flex flex-col min-h-0 lg:border-r border-[var(--border-primary)]"
        >
          <div className="flex-1 min-h-0">
            <CodeEditor value={css} onChange={setCSS} height="100%" />
          </div>
        </motion.div>

        {/* Preview Panel */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          className="flex-1 flex flex-col min-h-0"
        >
          <div className="flex items-center justify-between p-3 bg-[var(--bg-tertiary)] border-b border-[var(--border-primary)]">
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
              <span className="text-sm text-[var(--text-secondary)]">
                Preview
              </span>
            </div>
          </div>

          <div className="flex-1 relative overflow-hidden scene-container">
            <div
              className="absolute inset-0"
              dangerouslySetInnerHTML={{ __html: SANDBOX_HTML }}
            />
            <style>{SANDBOX_BASE_CSS}</style>
            <style>{appliedCSS}</style>
          </div>
        </motion.div>
      </main>

      {/* Control Bar */}
      <div className="flex items-center justify-center gap-4 p-4 bg-[var(--bg-secondary)] border-t border-[var(--border-primary)]">
        <Button variant="secondary" onClick={handleReset}>
          Reset
        </Button>
        <Button variant="primary" onClick={handleRun}>
          <Play size={18} />
          <span>Run Code</span>
        </Button>
      </div>
    </div>
  );
}
