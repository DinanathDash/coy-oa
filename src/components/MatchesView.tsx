"use client";

import { useState } from "react";
import { MessageCircle, MapPin } from "lucide-react";
import { PublicProfile } from "@/lib/db";

interface MatchItem extends PublicProfile {
  matchedAt: string;
}

interface MatchesViewProps {
  matches: MatchItem[];
  onOpenMatch: (match: PublicProfile) => void;
  onGoDiscover: () => void;
  onGoHome?: () => void;
}

type ChatFilterTab = "all" | "matches" | "admirers" | "crushes";

export default function MatchesView({
  matches,
  onOpenMatch,
  onGoDiscover,
  onGoHome,
}: MatchesViewProps) {
  const [activeFilter, setActiveFilter] = useState<ChatFilterTab>("all");

  const filterTabs = [
    { id: "all" as ChatFilterTab, label: "All" },
    { id: "matches" as ChatFilterTab, label: "Matches" },
    { id: "admirers" as ChatFilterTab, label: "Admirers" },
    { id: "crushes" as ChatFilterTab, label: "Crushes" },
  ];

  const handleGoHome = () => {
    if (onGoHome) {
      onGoHome();
    } else {
      onGoDiscover();
    }
  };

  return (
    <div className="w-full max-w-md mx-auto p-4 pb-24 flex flex-col">
      {/* 1. Header Title matching Image 1 */}
      <h2 className="text-3xl font-black text-[#15121D] px-1 mb-3">Chats</h2>

      {/* 2. Filter Pills matching Image 1 with zero layout-shift and no edge clipping */}
      <div className="flex items-center gap-2 px-1 py-1 mb-4 overflow-x-auto no-scrollbar">
        {filterTabs.map((tab) => {
          const isActive = activeFilter === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => setActiveFilter(tab.id)}
              className={`h-8 px-4 rounded-full text-xs font-bold transition-colors box-border shrink-0 flex items-center justify-center border-2 cursor-pointer ${
                isActive
                  ? "border-[#15121D] bg-white text-[#15121D]"
                  : "border-transparent bg-[#F3EFF9] text-[#6D6979] hover:bg-[#EBE5F5] hover:text-[#15121D]"
              }`}
            >
              <span>{tab.label}</span>
              {tab.id === "matches" && matches.length > 0 && (
                <span className="ml-1.5 px-1.5 py-0.2 rounded-full bg-[#FF3D81] text-white text-[10px] font-bold">
                  {matches.length}
                </span>
              )}
            </button>
          );
        })}
      </div>

      {/* 3. Tab Contents with identical container metrics to eliminate any jumping */}
      {(activeFilter === "all" || activeFilter === "matches") && matches.length === 0 ? (
        <div className="rounded-[28px] bg-[#F7F4FB] p-8 text-center flex flex-col items-center justify-center max-w-sm w-full mx-auto mt-2 min-h-[190px]">
          <h3 className="text-base font-black text-[#15121D] mb-1.5">No chats yet</h3>
          <p className="text-xs text-[#6D6979] font-medium leading-relaxed max-w-[240px] mb-5">
            When someone adds you, or it&apos;s a match, you can talk here.
          </p>
          <button
            onClick={handleGoHome}
            className="coy-btn px-6 py-2.5 rounded-full bg-[#FF3D81] hover:bg-[#D81E63] text-[#15121D] text-xs font-black shadow-[2px_2px_0px_#15121D] border-2 border-[#15121D]"
          >
            Go to Home
          </button>
        </div>
      ) : activeFilter === "admirers" ? (
        <div className="rounded-[28px] bg-[#F7F4FB] p-8 text-center flex flex-col items-center justify-center max-w-sm w-full mx-auto mt-2 min-h-[190px]">
          <h3 className="text-base font-black text-[#15121D] mb-1.5">No admirers yet</h3>
          <p className="text-xs text-[#6D6979] font-medium leading-relaxed max-w-[240px] mb-5">
            Admirers reveal their identity as soon as you both like each other.
          </p>
          <button
            onClick={onGoDiscover}
            className="coy-btn px-6 py-2.5 rounded-full bg-[#FF3D81] hover:bg-[#D81E63] text-[#15121D] text-xs font-black shadow-[2px_2px_0px_#15121D] border-2 border-[#15121D]"
          >
            Go to Discover
          </button>
        </div>
      ) : activeFilter === "crushes" ? (
        <div className="rounded-[28px] bg-[#F7F4FB] p-8 text-center flex flex-col items-center justify-center max-w-sm w-full mx-auto mt-2 min-h-[190px]">
          <h3 className="text-base font-black text-[#15121D] mb-1.5">No active crush chats</h3>
          <p className="text-xs text-[#6D6979] font-medium leading-relaxed max-w-[240px] mb-5">
            When a crush adds you back, your conversation unlocks right here.
          </p>
          <button
            onClick={handleGoHome}
            className="coy-btn px-6 py-2.5 rounded-full bg-[#FF3D81] hover:bg-[#D81E63] text-[#15121D] text-xs font-black shadow-[2px_2px_0px_#15121D] border-2 border-[#15121D]"
          >
            Go to Home
          </button>
        </div>
      ) : (
        /* Active Mutual Matches List */
        <div className="flex flex-col gap-3 mt-2">
          {matches.map((match) => (
            <div
              key={match.id}
              onClick={() => onOpenMatch(match)}
              className="group cursor-pointer rounded-[22px] bg-white border-2 border-[#15121D] shadow-[3px_3px_0px_#15121D] hover:shadow-[4px_4px_0px_#15121D] transition-all p-3.5 flex items-center gap-3.5"
            >
              {/* Avatar */}
              <div className="relative w-14 h-14 rounded-full border-2 border-[#15121D] shadow-[2px_2px_0px_#15121D] overflow-hidden bg-[#ECE9F2] shrink-0">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={match.photo}
                  alt={match.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform"
                />
                <div className="absolute bottom-0 right-0 w-3.5 h-3.5 rounded-full bg-[#25D366] border border-[#15121D]" />
              </div>

              {/* Info */}
              <div className="flex-1 min-w-0">
                <div className="flex items-baseline gap-2">
                  <h4 className="font-black text-base text-[#15121D] truncate">
                    {match.name}
                  </h4>
                  <span className="text-xs font-bold text-[#6D6979]">
                    {match.age}
                  </span>
                </div>

                <div className="flex items-center gap-1 text-xs text-[#6D6979] font-medium truncate mt-0.5">
                  <MapPin className="w-3 h-3 text-[#FF3D81] shrink-0" />
                  <span className="truncate">{match.city_or_college}</span>
                </div>

                <div className="flex items-center gap-1.5 mt-1">
                  <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-[#FFE4EF] text-[#D81E63] border border-[#15121D]">
                    Mutual match
                  </span>
                </div>
              </div>

              {/* Quick WhatsApp Action */}
              <a
                href={`https://wa.me/?text=${encodeURIComponent(
                  `Hey ${match.name}! We matched on Coy`
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                onClick={(e) => e.stopPropagation()}
                title="Chat on WhatsApp"
                className="coy-btn w-10 h-10 rounded-full bg-[#25D366] hover:bg-[#1EBE5D] flex items-center justify-center shrink-0 shadow-[2px_2px_0px_#15121D]"
              >
                <MessageCircle className="w-5 h-5 text-[#15121D] fill-[#15121D]" />
              </a>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
