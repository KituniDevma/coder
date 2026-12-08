import React from 'react';
import { Home, Grid2x2, FileText, User, PhoneCall } from 'lucide-react';
import type { TabId } from '../types';

interface LayoutProps {
  activeTab: TabId;
  onSelectTab: (tab: TabId) => void;
  showBottomNav?: boolean;
  showQuickCallFab?: boolean;
  onQuickCall?: () => void;
  children: React.ReactNode;
}

export const Layout: React.FC<LayoutProps> = ({
  activeTab,
  onSelectTab,
  showBottomNav = true,
  showQuickCallFab = false,
  onQuickCall,
  children,
}) => {
  const navItems: { id: TabId; label: string; icon: React.ReactNode }[] = [
    { id: 'start', label: 'Start', icon: <Home className="w-5 h-5" /> },
    { id: 'services', label: 'Services', icon: <Grid2x2 className="w-5 h-5" /> },
    { id: 'activities', label: 'Activities', icon: <FileText className="w-5 h-5" /> },
    { id: 'account', label: 'Account', icon: <User className="w-5 h-5" /> },
  ];

  return (
    <div className="min-h-screen bg-slate-200/80 flex justify-center sm:py-6">
      <div className="w-full max-w-[430px] min-h-screen sm:min-h-[844px] sm:max-h-[900px] bg-white sm:rounded-[32px] sm:shadow-2xl sm:border sm:border-slate-300/80 flex flex-col overflow-hidden relative">
        <main className="flex-1 overflow-y-auto relative bg-[#F5F7FA]">{children}</main>

        {showQuickCallFab && (
          <button
            onClick={onQuickCall}
            title="Quick Medical Help"
            className="absolute right-4 bottom-20 w-12 h-12 rounded-full bg-[#0066CC] text-white shadow-lg shadow-blue-900/25 flex items-center justify-center hover:bg-[#0055AA] active:scale-95 transition z-20"
          >
            <PhoneCall className="w-5 h-5" />
          </button>
        )}

        {showBottomNav && (
          <nav className="bg-white border-t border-slate-200 px-2 py-1.5 flex items-center justify-around shrink-0 z-20">
            {navItems.map((item) => {
              const active = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => onSelectTab(item.id)}
                  className={`flex flex-col items-center justify-center py-1 px-3 rounded-xl transition ${
                    active ? 'text-[#0066CC] font-semibold' : 'text-slate-500 hover:text-slate-800'
                  }`}
                >
                  {item.icon}
                  <span className="text-[11px] mt-1">{item.label}</span>
                </button>
              );
            })}
          </nav>
        )}
      </div>
    </div>
  );
};
