"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Home, Compass, MessageCircle, User } from "lucide-react";

export type TabType = "home" | "discover" | "matches" | "profile";

interface BottomNavProps {
  currentTab?: TabType;
  onChangeTab?: (tab: TabType) => void;
  matchesCount?: number;
}

export default function BottomNav({ currentTab, onChangeTab, matchesCount }: BottomNavProps) {
  const pathname = usePathname();
  const [internalMatchesCount, setInternalMatchesCount] = useState(matchesCount ?? 0);

  useEffect(() => {
    if (matchesCount !== undefined) {
      setInternalMatchesCount(matchesCount);
      return;
    }
    // Fetch live matches count if not provided
    fetch("/api/matches")
      .then((res) => res.json())
      .then((data) => {
        if (data.success && data.matches) {
          setInternalMatchesCount(data.matches.length);
        }
      })
      .catch(() => {});
  }, [matchesCount]);

  // Determine active tab based on pathname or prop
  let activeTab: TabType = "home";
  if (currentTab) {
    activeTab = currentTab;
  } else if (pathname === "/") {
    activeTab = "home";
  } else if (pathname.startsWith("/discover")) {
    activeTab = "discover";
  } else if (pathname.startsWith("/chats") || pathname.startsWith("/matches")) {
    activeTab = "matches";
  } else if (pathname.startsWith("/profile")) {
    activeTab = "profile";
  }

  const tabs = [
    { id: "home" as TabType, label: "Home", href: "/", icon: Home },
    { id: "discover" as TabType, label: "Discover", href: "/discover", icon: Compass },
    { id: "matches" as TabType, label: "Chats", href: "/chats", icon: MessageCircle, badge: internalMatchesCount },
    { id: "profile" as TabType, label: "Profile", href: "/profile", icon: User },
  ];

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-40 bg-white border-t-2 border-[#15121D] pb-[env(safe-area-inset-bottom,0px)]">
      <div className="max-w-md mx-auto h-[68px] px-3 flex items-center justify-around">
        {tabs.map((tab) => {
          const Icon = tab.icon;
          const isActive = activeTab === tab.id;

          const content = (
            <div className="relative flex flex-col items-center justify-center py-1 transition-transform active:scale-95 flex-1 w-full">
              {isActive ? (
                /* Active state matching Image 2: Horizontal pink stadium pill with 2px border and 3px offset shadow */
                <div className="w-[62px] h-[32px] rounded-full bg-[#FF3D81] border-2 border-[#15121D] shadow-[3px_3px_0px_#15121D] flex items-center justify-center transition-all">
                  <Icon className="w-[19px] h-[19px] text-[#15121D] stroke-[2.4]" />
                </div>
              ) : (
                /* Inactive state: Clean icon without background */
                <div className="w-[62px] h-[32px] flex items-center justify-center">
                  <Icon className="w-[21px] h-[21px] text-[#504C5A] stroke-[2]" />
                </div>
              )}

              <span
                className={`text-[11px] mt-1 tracking-tight font-extrabold ${
                  isActive ? "text-[#15121D]" : "text-[#6D6979]"
                }`}
              >
                {tab.label}
              </span>

              {/* Badge for unread matches */}
              {tab.badge !== undefined && tab.badge > 0 && (
                <span className="absolute top-0 right-3 min-w-[16px] h-4 px-1 rounded-full bg-[#FF3D81] border border-[#15121D] text-white text-[9px] font-black flex items-center justify-center shadow-[1px_1px_0px_#15121D]">
                  {tab.badge}
                </span>
              )}
            </div>
          );

          if (onChangeTab) {
            return (
              <button
                key={tab.id}
                onClick={() => onChangeTab(tab.id)}
                className="flex-1 flex justify-center"
              >
                {content}
              </button>
            );
          }

          return (
            <Link key={tab.id} href={tab.href} className="flex-1 flex justify-center">
              {content}
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
