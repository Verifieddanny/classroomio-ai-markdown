"use client";

import { Sparkles, CheckCheck, AlignLeft, PenLine } from "lucide-react";

export interface SlashCommand {
  label: string;
  icon: React.ReactNode;
  instruction: string;
}

export const slashCommands: SlashCommand[] = [
  {
    label: "Fix Grammar",
    icon: <CheckCheck size={14} />,
    instruction:
      "Fix the grammar and spelling of the following markdown. Return only the corrected markdown, nothing else.",
  },
  {
    label: "Summarize",
    icon: <AlignLeft size={14} />,
    instruction:
      "Summarize the following markdown content into a concise version. Return only the summary in markdown format.",
  },
  {
    label: "Continue Writing",
    icon: <PenLine size={14} />,
    instruction:
      "Continue writing from where the following markdown left off. Match the tone and style. Return only the new content in markdown format.",
  },
  {
    label: "Improve Writing",
    icon: <Sparkles size={14} />,
    instruction:
      "Improve the clarity and flow of the following markdown. Make it more professional and readable. Return only the improved markdown.",
  },
];

interface SlashCommandMenuProps {
  position: { top: number; left: number };
  onSelect: (command: SlashCommand) => void;
  onClose: () => void;
}

export default function SlashCommandMenu({
  position,
  onSelect,
  onClose,
}: SlashCommandMenuProps) {
  return (
    <>
      <div className="fixed inset-0 z-40" onClick={onClose} />
      <div
        className="absolute z-50 w-56 bg-neutral-900 border border-border-custom rounded-lg shadow-xl overflow-hidden"
        style={{ top: position.top, left: position.left }}
      >
        <div className="px-3 py-2 border-b border-border-custom">
          <p className="text-[10px] font-mono text-muted-custom uppercase tracking-wider">
            AI Commands
          </p>
        </div>
        {slashCommands.map((command) => (
          <button
            key={command.label}
            onClick={() => onSelect(command)}
            className="w-full flex items-center gap-3 px-3 py-2.5 text-sm text-neutral-300 hover:bg-neutral-800 hover:text-white transition-colors text-left"
          >
            <span className="text-accent-custom">{command.icon}</span>
            {command.label}
          </button>
        ))}
      </div>
    </>
  );
}
