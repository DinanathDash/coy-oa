"use client";

import { MessageCircle, Heart, MapPin } from "lucide-react";
import { PublicProfile } from "@/lib/db";

interface MatchItem extends PublicProfile {
  matchedAt: string;
}

interface MatchesViewProps {
  matches: MatchItem[];
  onOpenMatch: (match: PublicProfile) => void;
  onGoDiscover: () => void;
}

export default function MatchesView({ matches, onOpenMatch, onGoDiscover }: MatchesViewProps) {
  if (matches.length === 0) {
    return (
      <div className="flex-1 flex flex-col items-center justify-center p-6 text-center max-w-sm mx-auto">
        <div className="w-16 h-16 rounded-full bg-[#FFE4EF] border-2 border-[#15121D] shadow-[3px_3px_0px_#15121D] flex items-center justify-center mb-4">
          <Heart className="w-8 h-8 text-[#FF3D81] fill-[#FFE4EF]" />
        </div>

        <h3 className="text-2xl font-black text-[#15121D] tracking-tight">
          No matches yet
        </h3>

        <p className="mt-2 text-sm text-[#6D6979] font-medium leading-relaxed">
          Matches appear here when someone you liked on Discover likes you back. Remember, it&apos;s 100% double-blind!
        </p>

        <button
          onClick={onGoDiscover}
          className="coy-btn mt-6 py-2.5 px-6 rounded-full bg-[#FF3D81] hover:bg-[#D81E63] text-white font-black text-sm shadow-[3px_3px_0px_#15121D]"
        >
          Go to Discover
        </button>
      </div>
    );
  }

  return (
    <div className="w-full max-w-md mx-auto p-4 pb-24">
      {/* Header Banner */}
      <div className="mb-4 rounded-[20px] bg-[#E7E0FF] border-2 border-[#15121D] shadow-[3px_3px_0px_#15121D] p-4 flex items-center justify-between">
        <div>
          <span className="text-xs font-black uppercase tracking-wider text-[#553C9A]">
            Mutual Connections
          </span>
          <h2 className="text-2xl font-black text-[#15121D]">Your Matches</h2>
        </div>
        <span className="w-8 h-8 rounded-full bg-white border-2 border-[#15121D] shadow-[1px_1px_0px_#15121D] flex items-center justify-center font-black text-sm text-[#15121D]">
          {matches.length}
        </span>
      </div>

      {/* Match Cards List */}
      <div className="flex flex-col gap-3">
        {matches.map((match) => (
          <div
            key={match.id}
            onClick={() => onOpenMatch(match)}
            className="group cursor-pointer rounded-[18px] bg-white border-2 border-[#15121D] shadow-[3px_3px_0px_#15121D] hover:shadow-[4px_4px_0px_#15121D] transition-all p-3.5 flex items-center gap-3.5"
          >
            {/* Avatar */}
            <div className="relative w-14 h-14 rounded-full border-2 border-[#15121D] shadow-[2px_2px_0px_#15121D] overflow-hidden bg-[#ECE9F2] shrink-0">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={match.photo}
                alt={match.name}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform"
              />
              <div className="absolute bottom-0 right-0 w-4 h-4 rounded-full bg-[#25D366] border border-[#15121D]" />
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
                `Hey ${match.name}! We matched on Coy ❤️`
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
    </div>
  );
}
