// app/components/Sidebar.tsx
import { Folder, Search, Blocks, User, Plus, Settings, HelpCircle } from "lucide-react";

export default function Sidebar() {
  const mainNav = [
    { icon: Folder, label: "Files", active: true },
    { icon: Search, label: "Search" },
    { icon: Blocks, label: "Extensions" },
    { icon: User, label: "Account" },
  ];

  return (
    <aside className="w-64 border-r border-border-custom bg-sidebar flex flex-col justify-between h-[calc(100vh-3.5rem)]">
      <div className="p-4 space-y-6">
        {/* Workspace Brand Header */}
        <div>
          <h2 className="text-sm font-semibold text-accent-custom tracking-wide">Workspace</h2>
          <p className="text-xs text-muted-custom">Local Drafts</p>
        </div>

        {/* Navigation List */}
        <nav className="space-y-1">
          {mainNav.map((item) => (
            <button
              key={item.label}
              className={`w-full flex items-center gap-3 px-3 py-2 text-sm font-medium rounded-md transition-all ${
                item.active 
                  ? "bg-neutral-900 text-white border-l-2 border-accent-custom rounded-l-none" 
                  : "text-muted-custom hover:text-white hover:bg-neutral-900/50"
              }`}
            >
              <item.icon size={16} />
              {item.label}
            </button>
          ))}
        </nav>
      </div>

      {/* Lower Section Controls */}
      <div className="p-4 border-t border-border-custom space-y-4">
        <button className="w-full flex items-center justify-center gap-2 rounded-md border border-border-custom py-2 text-xs font-medium text-white bg-transparent hover:bg-neutral-900 transition-colors">
          <Plus size={14} />
          New Document
        </button>

        <div className="space-y-1 text-muted-custom">
          <button className="w-full flex items-center gap-3 px-3 py-1.5 text-xs font-medium hover:text-white transition-colors">
            <Settings size={14} />
            Settings
          </button>
          <button className="w-full flex items-center gap-3 px-3 py-1.5 text-xs font-medium hover:text-white transition-colors">
            <HelpCircle size={14} />
            Help
          </button>
        </div>
      </div>
    </aside>
  );
}