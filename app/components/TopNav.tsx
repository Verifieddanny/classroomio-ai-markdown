// app/components/TopNav.tsx
"use client";

import { Monitor, Code2, Share2, Circle } from "lucide-react";

interface TopNavProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
}

export default function TopNav({ activeTab, setActiveTab }: TopNavProps) {
  const navItems = ["Editor", "Preview", "Settings"];

  return (
    <header className="flex h-14 items-center justify-between border-b border-border-custom bg-sidebar px-6">
      {/* Logo Area */}
      <div className="flex items-center gap-2">
        <span className="text-xl font-bold tracking-tight text-white">Edge</span>
      </div>

      {/* Main Tabs */}
      <nav className="flex space-x-6 h-full items-center">
        {navItems.map((item) => (
          <button
            key={item}
            onClick={() => setActiveTab(item.toLowerCase())}
            className={`relative h-full text-sm font-medium transition-colors hover:text-white ${
              activeTab === item.toLowerCase() ? "text-accent-custom" : "text-muted-custom"
            }`}
          >
            {item}
            {activeTab === item.toLowerCase() && (
              <span className="absolute bottom-0 left-0 right-0 h-[2px] bg-accent-custom" />
            )}
          </button>
        ))}
      </nav>

      {/* Right Actions */}
      <div className="flex items-center gap-4">
        <div className="flex items-center gap-1 rounded-full bg-neutral-900 px-3 py-1 text-xs font-medium text-emerald-400 border border-neutral-800">
          <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse" />
          LIVE
        </div>
        
        <div className="flex items-center gap-3 text-muted-custom border-r border-border-custom pr-3">
          <button className="hover:text-white transition-colors"><Monitor size={18} /></button>
          <button className="hover:text-white transition-colors"><Code2 size={18} /></button>
          <button className="hover:text-white transition-colors"><Share2 size={18} /></button>
        </div>

        <a 
          href="https://github.com" 
          target="_blank" 
          className="flex items-center gap-2 rounded-md bg-accent-custom px-3 py-1.5 text-xs font-semibold text-black hover:bg-opacity-90 transition-all"
        >
          <Circle size={14} />
          GitHub
        </a>
      </div>
    </header>
  );
}