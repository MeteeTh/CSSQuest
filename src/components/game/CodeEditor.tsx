"use client";

import { useRef, useCallback, useEffect, useState } from "react";
import Editor, { OnMount, OnChange } from "@monaco-editor/react";
import type { editor, Position } from "monaco-editor";
import { cn } from "@/lib/utils";

interface CodeEditorProps {
  value: string;
  onChange: (value: string) => void;
  allowedProperties?: string[];
  readOnlyRanges?: { startLine: number; endLine: number }[];
  height?: string | number;
  className?: string;
  placeholder?: string;
}

// ... imports
import { useProgressStore } from "@/store/progressStore";

// ... (CodeEditorProps interface remains the same)

export function CodeEditor({
  value,
  onChange,
  allowedProperties = [],
  height = "100%",
  className,
  placeholder = "/* Type your CSS here */\n.target {\n  \n}",
}: CodeEditorProps) {
  const editorRef = useRef<editor.IStandaloneCodeEditor | null>(null);
  const [isMounted, setIsMounted] = useState(false);
  const { settings } = useProgressStore();

  useEffect(() => {
    setIsMounted(true);
  }, []);

  // Effect to update editor options when settings change
  useEffect(() => {
    if (editorRef.current) {
      editorRef.current.updateOptions({
        fontSize: settings.fontSize,
      });
      // Theme handling is done via monaco.editor.setTheme which is global
      // We'll handle it in a separate effect or here if we access monaco instance
      // But updateOptions is strictly for editor options
    }
  }, [settings.fontSize]);

  const handleEditorMount: OnMount = useCallback(
    (editor, monaco) => {
      editorRef.current = editor;

      // Define themes
      monaco.editor.defineTheme("css-puzzle-dark", {
        base: "vs-dark",
        inherit: true,
        rules: [
          { token: "selector", foreground: "c792ea" },
          { token: "property", foreground: "82aaff" },
          { token: "value", foreground: "c3e88d" },
          { token: "string", foreground: "c3e88d" },
          { token: "number", foreground: "f78c6c" },
          { token: "unit", foreground: "f78c6c" },
          { token: "comment", foreground: "637777", fontStyle: "italic" },
          { token: "keyword", foreground: "c792ea" },
        ],
        colors: {
          "editor.background": "#12121a",
          "editor.foreground": "#d4d4d4",
          "editor.lineHighlightBackground": "#1a1a28",
          "editor.selectionBackground": "#3d3d5c",
          "editorCursor.foreground": "#8b5cf6",
          "editorLineNumber.foreground": "#4a4a5a",
          "editorLineNumber.activeForeground": "#8b5cf6",
          "editor.selectionHighlightBackground": "#3d3d5c40",
          "editorIndentGuide.background1": "#2a2a3a",
          "editorIndentGuide.activeBackground1": "#4a4a5a",
          "editorGutter.background": "#12121a",
          "editorWidget.background": "#1a1a28",
          "editorSuggestWidget.background": "#1a1a28",
          "editorSuggestWidget.border": "#2a2a3a",
          "editorSuggestWidget.selectedBackground": "#3d3d5c",
        },
      });

      monaco.editor.defineTheme("synthwave", {
        base: "vs-dark",
        inherit: true,
        rules: [
          { token: "comment", foreground: "848bbd", fontStyle: "italic" },
          { token: "keyword", foreground: "ff7edb" },
          { token: "selector", foreground: "fe4450" },
          { token: "property", foreground: "fdfdfd" }, // bright white/props
          { token: "value", foreground: "fede5d" }, // yellow/values
          { token: "string", foreground: "ff9e64" },
          { token: "number", foreground: "f78c6c" },
          { token: "unit", foreground: "f78c6c" },
        ],
        colors: {
          "editor.background": "#2b213a",
          "editor.foreground": "#ffffff",
          "editor.lineHighlightBackground": "#34294f",
          "editor.selectionBackground": "#453863",
          "editorCursor.foreground": "#fe4450",
          "editorLineNumber.foreground": "#848bbd",
          "editorLineNumber.activeForeground": "#fe4450",
        },
      });

      // Set initial theme based on settings
      const themeMap: Record<string, string> = {
        "vs-dark": "css-puzzle-dark", // Map vs-dark preference to our custom dark
        "vs-light": "vs-light",
        synthwave: "synthwave",
      };

      monaco.editor.setTheme(
        themeMap[settings.editorTheme] || "css-puzzle-dark",
      );

      // Configure CSS language suggestions
      if (allowedProperties.length > 0) {
        // ... (existing completion provider logic)
        monaco.languages.registerCompletionItemProvider("css", {
          provideCompletionItems: (
            model: editor.ITextModel,
            position: Position,
          ) => {
            const word = model.getWordUntilPosition(position);
            const range = {
              startLineNumber: position.lineNumber,
              endLineNumber: position.lineNumber,
              startColumn: word.startColumn,
              endColumn: word.endColumn,
            };

            const suggestions = allowedProperties.map((prop) => ({
              label: prop,
              kind: monaco.languages.CompletionItemKind.Property,
              insertText: `${prop}: `,
              range,
              detail: "Allowed property",
            }));

            return { suggestions };
          },
        });
      }

      // Focus the editor
      editor.focus();
    },
    [allowedProperties, settings.editorTheme],
  );

  // Monitor theme changes specifically if valid, though handled on mount,
  // dynamic changes need to access monaco instance.
  // We can use the @monaco-editor/react 'loader' or global window.monaco if available,
  // but better to just let the Editor component prop handle it if possible or use a ref for monaco instance.

  // Simplest way for dynamic theme update with this library:
  // The library's `onMount` gives us the `monaco` instance. We should store it.
  const monacoRef = useRef<any>(null); // Use existing Monaco types if possible or any

  const handleMountWrapper: OnMount = (editor, monaco) => {
    monacoRef.current = monaco;
    handleEditorMount(editor, monaco);
  };

  useEffect(() => {
    if (monacoRef.current) {
      const themeMap: Record<string, string> = {
        "vs-dark": "css-puzzle-dark",
        "vs-light": "vs-light",
        synthwave: "synthwave",
      };
      monacoRef.current.editor.setTheme(
        themeMap[settings.editorTheme] || "css-puzzle-dark",
      );
    }
  }, [settings.editorTheme]);

  const handleChange: OnChange = useCallback(
    (newValue) => {
      onChange(newValue || "");
    },
    [onChange],
  );

  if (!isMounted) {
    return (
      <div
        className={cn(
          "bg-[#12121a] rounded-xl flex items-center justify-center",
          className,
        )}
        style={{ height }}
      >
        <div className="text-[var(--text-muted)] animate-pulse">
          Loading editor...
        </div>
      </div>
    );
  }

  return (
    <div
      className={cn(
        "editor-container overflow-hidden h-full flex flex-col",
        className,
      )}
      style={{ height }}
    >
      {/* Editor Header */}
      <div className="editor-header flex-shrink-0">
        <div className="flex gap-2">
          <span className="editor-dot red"></span>
          <span className="editor-dot yellow"></span>
          <span className="editor-dot green"></span>
        </div>
        <span className="text-xs text-[var(--text-muted)] ml-2 font-mono">
          styles.css
        </span>
      </div>

      {/* Monaco Editor */}
      <div className="flex-1 min-h-0">
        <Editor
          height="100%"
          language="css"
          value={value || placeholder}
          onChange={handleChange}
          onMount={handleMountWrapper}
          options={{
            minimap: { enabled: false },
            fontSize: settings.fontSize, // Use from store
            fontFamily: "'JetBrains Mono', monospace",
            fontLigatures: true,
            lineNumbers: "on",
            lineHeight: 22,
            padding: { top: 16, bottom: 16 },
            scrollBeyondLastLine: false,
            wordWrap: "on",
            automaticLayout: true,
            tabSize: 2,
            insertSpaces: true,
            formatOnPaste: true,
            formatOnType: true,
            suggestOnTriggerCharacters: true,
            quickSuggestions: true,
            acceptSuggestionOnEnter: "on",
            cursorBlinking: "smooth",
            cursorSmoothCaretAnimation: "on",
            smoothScrolling: true,
            renderLineHighlight: "line",
            roundedSelection: true,
            contextmenu: true,
            folding: true,
            glyphMargin: false,
            overviewRulerBorder: false,
            hideCursorInOverviewRuler: true,
            scrollbar: {
              vertical: "auto",
              horizontal: "auto",
              verticalScrollbarSize: 8,
              horizontalScrollbarSize: 8,
            },
          }}
          loading={
            <div className="flex items-center justify-center h-full bg-[#12121a]">
              <div className="text-[var(--text-muted)] animate-pulse">
                Loading editor...
              </div>
            </div>
          }
        />
      </div>
    </div>
  );
}
