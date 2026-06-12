"use client";

import { Eye } from "lucide-react";
import Markdown from "react-markdown";

interface PreviewPanelProps {
  markdown: string;
}

export default function PreviewPanel({ markdown }: PreviewPanelProps) {
  if (!markdown) {
    return (
      <div className="w-1/3 border-l border-border-custom bg-background flex flex-col items-center justify-center text-center p-6 select-none">
        <div className="text-neutral-700 mb-4 animate-pulse">
          <Eye size={40} strokeWidth={1.2} />
        </div>
        <h3 className="text-sm font-semibold text-neutral-400 mb-1">Live Preview</h3>
        <p className="text-xs text-muted-custom max-w-xs">
          Content will render here in real-time
        </p>
        <div className="mt-6 w-48 space-y-2 opacity-20">
          <div className="h-2 bg-neutral-600 rounded w-full"></div>
          <div className="h-2 bg-neutral-600 rounded w-5/6"></div>
          <div className="h-2 bg-neutral-600 rounded w-2/3"></div>
        </div>
      </div>
    );
  }

  return (
    <div className="w-1/3 border-l border-border-custom bg-background overflow-y-auto p-6">
      <div className="prose prose-invert prose-sm max-w-none prose-headings:text-neutral-200 prose-p:text-neutral-400 prose-strong:text-neutral-200 prose-code:text-accent-custom prose-pre:bg-neutral-900 prose-pre:border prose-pre:border-border-custom">
        <Markdown>{markdown}</Markdown>
      </div>
    </div>
  );
}

