"use client";

import { Home, Compass, MessageCircleHeart, User } from "lucide-react";

export type TabType = "home" | "discover" | "matches" | "profile";

interface BottomNavProps {
  currentTab: TabType;
  onChangeTab: (tab: TabType) => void;
  matchesCount: number;
}

export default function BottomNav({ currentTab, onChangeTab, matchesCount }: BottomNavProps) {
  const tabs = [
    { id: "home" as TabType, label: "Home", icon: Home },
    { id: "discover" as TabType, label: "Discover", icon: Compass },
    { id: "matches" as TabType, label: "Matches", icon: MessageCircleHeart, badge: matchesCount },
    { id: "profile" as TabType, label: "Profile", icon: User },
  ];

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-30 bg-white border-t-2 border-[#15121D]">
      <div className="max-w-md mx-auto h-16 px-4 flex items-center justify-around">
        {tabs.map((tab) => {
          const Icon = tab.icon;
          const isActive = currentTab === tab.id;

          return (
            <button
              key={tab.id}
              onClick={() => onChangeTab(tab.id)}
              className="relative flex flex-col items-center justify-center py-1 px-3 transition-transform active:scale-95"
            >
              <div
                className={`p-1.5 rounded-full transition-colors ${
                  isActive
                    ? "bg-[#FFE4EF] text-[#FF3D81] border-2 border-[#15121D] shadow-[2px_2px_0px_#15121D]"
                    : "text-[#6D6979] hover:text-[#15121D]"
                }`}
              >
                <Icon className="w-5 h-5 stroke-[2.2]" />
              </div>
              <span
                className={`text-[11px] mt-0.5 font-bold ${
                  isActive ? "text-[#15121D]" : "text-[#6D6979]"
                }`}
              >
                {tab.label}
              </span>

              {tab.badge !== undefined && tab.badge > 0 && (
                <span className="absolute top-0.5 right-2 min-w-4 h-4 px-1 rounded-full bg-[#FF3D81] border border-[#15121D] text-white text-[10px] font-black flex items-center justify-center">
                  {tab.badge}
                </span>
              )}
            </button>
          );
        })}
      </div>
    </nav>
  );
}
