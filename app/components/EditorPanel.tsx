"use client";

import { useRef, useState, useCallback } from "react";
import { Sparkles, Send, Loader2 } from "lucide-react";
import { SubmitEvent, ChangeEvent } from "react";
import SlashCommandMenu, { SlashCommand } from "./SlashCommandMenu";

interface EditorPanelProps {
  markdown: string;
  setMarkdown: (value: string) => void;
  input: string;
  handleInputChange: (e: ChangeEvent<HTMLInputElement>) => void;
  handleSubmit: (e: SubmitEvent<HTMLFormElement>) => void;
  isLoading: boolean;
  onSlashCommand: (command: SlashCommand, context: string) => void;
}

export default function EditorPanel({
  markdown,
  setMarkdown,
  input,
  handleInputChange,
  handleSubmit,
  isLoading,
  onSlashCommand,
}: EditorPanelProps) {
  const textareaRef = useRef<HTMLTextAreaElement>(null);
  const [menuPosition, setMenuPosition] = useState<{
    top: number;
    left: number;
  } | null>(null);
  const [slashIndex, setSlashIndex] = useState<number | null>(null);

  const getCaretCoordinates = useCallback(() => {
    const textarea = textareaRef.current;
    if (!textarea) return { top: 0, left: 0 };

    const mirror = document.createElement("div");
    const style = window.getComputedStyle(textarea);

    mirror.style.position = "absolute";
    mirror.style.visibility = "hidden";
    mirror.style.whiteSpace = "pre-wrap";
    mirror.style.wordWrap = "break-word";
    mirror.style.width = style.width;
    mirror.style.font = style.font;
    mirror.style.padding = style.padding;
    mirror.style.lineHeight = style.lineHeight;
    mirror.style.letterSpacing = style.letterSpacing;

    const textBeforeCursor = textarea.value.substring(
      0,
      textarea.selectionStart
    );
    mirror.textContent = textBeforeCursor;

    const marker = document.createElement("span");
    marker.textContent = "|";
    mirror.appendChild(marker);

    document.body.appendChild(mirror);

    const textareaRect = textarea.getBoundingClientRect();
    const markerRect = marker.getBoundingClientRect();
    const mirrorRect = mirror.getBoundingClientRect();

    document.body.removeChild(mirror);

    return {
      top:
        textareaRect.top +
        (markerRect.top - mirrorRect.top) -
        textarea.scrollTop +
        24,
      left:
        textareaRect.left +
        (markerRect.left - mirrorRect.left) -
        textarea.scrollLeft,
    };
  }, []);

  const handleTextareaChange = (e: ChangeEvent<HTMLTextAreaElement>) => {
    const value = e.target.value;
    const cursorPos = e.target.selectionStart;
    setMarkdown(value);

    const textBeforeCursor = value.substring(0, cursorPos);
    const match = textBeforeCursor.match(/\/ai$/);

    if (match) {
      setSlashIndex(cursorPos - 3); 
      // /ai -> "/" = 88
      const coords = getCaretCoordinates();
      setMenuPosition(coords);
    } else if (menuPosition) {
      setMenuPosition(null);
      setSlashIndex(null);
    }
  };

  const handleCommandSelect = (command: SlashCommand) => {
    const textarea = textareaRef.current;
    if (!textarea || slashIndex === null) return;

    const before = markdown.substring(0, slashIndex);
    const after = markdown.substring(slashIndex + 3);
    const cleanedMarkdown = before + after;
    setMarkdown(cleanedMarkdown);

    setMenuPosition(null);
    setSlashIndex(null);

    onSlashCommand(command, cleanedMarkdown);
  };

  const handleMenuClose = () => {
    setMenuPosition(null);
    setSlashIndex(null);
  };

  return (
    <div className="flex-1 flex flex-col h-full bg-background overflow-hidden relative">
      <div className="px-8 pt-6 pb-2">
        <div className="text-xs tracking-widest text-muted-custom font-mono uppercase border-b border-border-custom/30 pb-2">
          UNTITLED_DOCUMENT.MD
        </div>
      </div>

      <div className="flex-1 overflow-y-auto px-8">
        <textarea
          ref={textareaRef}
          value={markdown}
          onChange={handleTextareaChange}
          placeholder="Start writing markdown here, or type /ai for commands..."
          className="w-full h-full bg-transparent text-sm font-mono text-neutral-300 placeholder-muted-custom outline-none resize-none leading-relaxed"
        />
      </div>

      {menuPosition && (
        <SlashCommandMenu
          position={menuPosition}
          onSelect={handleCommandSelect}
          onClose={handleMenuClose}
        />
      )}

      <form onSubmit={handleSubmit} className="px-8 py-4 border-t border-border-custom">
        <div className="flex items-center gap-3 bg-neutral-900/50 border border-border-custom rounded-lg px-4 py-2">
          <Sparkles size={16} className="text-accent-custom shrink-0" />
          <input
            type="text"
            value={input}
            onChange={handleInputChange}
            placeholder="Ask AI to generate markdown..."
            disabled={isLoading}
            className="flex-1 bg-transparent text-sm text-neutral-300 placeholder-muted-custom outline-none"
          />
          <button
            type="submit"
            disabled={isLoading || !input.trim()}
            className="text-accent-custom hover:text-green-300 disabled:text-neutral-600 transition-colors"
          >
            {isLoading ? (
              <Loader2 size={16} className="animate-spin" />
            ) : (
              <Send size={16} />
            )}
          </button>
        </div>
      </form>
    </div>
  );
}
