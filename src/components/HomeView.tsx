"use client";

import { Sparkles, Plus, ArrowRight } from "lucide-react";

interface HomeViewProps {
  onGoDiscover: () => void;
}

export default function HomeView({ onGoDiscover }: HomeViewProps) {
  return (
    <div className="w-full max-w-md mx-auto p-4 pb-24 flex flex-col gap-4">
      {/* Hero Banner matching Coy app screenshot 4 */}
      <div className="rounded-[22px] bg-[#E7E0FF] border-2 border-[#15121D] shadow-[4px_4px_0px_#15121D] p-5 flex flex-col gap-3">
        <div className="flex items-start justify-between">
          <h2 className="text-xl font-black text-[#15121D] leading-tight">
            Find out if your crush likes you back 👀
          </h2>
        </div>

        <ol className="text-xs font-bold text-[#15121D] space-y-1.5 pl-1">
          <li className="flex items-center gap-2">
            <span className="w-4 h-4 rounded-full bg-white border border-[#15121D] flex items-center justify-center text-[10px]">1</span>
            Add them
          </li>
          <li className="flex items-center gap-2">
            <span className="w-4 h-4 rounded-full bg-white border border-[#15121D] flex items-center justify-center text-[10px]">2</span>
            We notify them anonymously
          </li>
          <li className="flex items-center gap-2">
            <span className="w-4 h-4 rounded-full bg-white border border-[#15121D] flex items-center justify-center text-[10px]">3</span>
            They add you → Match!
          </li>
        </ol>

        <button
          onClick={onGoDiscover}
          className="coy-btn self-end mt-1 px-4 py-2 rounded-full bg-[#FF3D81] hover:bg-[#D81E63] text-white font-black text-xs shadow-[2px_2px_0px_#15121D] flex items-center gap-1.5"
        >
          <span>Try Discover Tab</span>
          <ArrowRight className="w-3.5 h-3.5" />
        </button>
      </div>

      {/* Your Crushes list placeholder */}
      <div className="rounded-[22px] bg-white border-2 border-[#15121D] shadow-[3px_3px_0px_#15121D] p-5">
        <div className="flex items-center justify-between pb-3 border-b border-[#ECE9F2]">
          <h3 className="font-black text-lg text-[#15121D]">Your crushes</h3>
          <span className="text-xs font-bold px-2 py-0.5 rounded-full bg-[#ECE9F2] text-[#6D6979]">
            0/3
          </span>
        </div>

        <div className="divide-y divide-[#ECE9F2] pt-1">
          <div className="py-3 flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-[#FFE4EF] border-2 border-[#15121D] flex items-center justify-center text-[#FF3D81]">
              <Plus className="w-5 h-5 stroke-[3]" />
            </div>
            <div>
              <p className="text-sm font-black text-[#15121D]">Add a crush</p>
              <p className="text-xs text-[#6D6979] font-medium">By phone number or email</p>
            </div>
          </div>

          <div className="py-3 flex items-center gap-3 opacity-60">
            <div className="w-10 h-10 rounded-full border-2 border-dashed border-[#15121D] flex items-center justify-center text-[#15121D]">
              <Plus className="w-4 h-4 stroke-[2]" />
            </div>
            <p className="text-sm font-bold text-[#6D6979]">Free slot</p>
          </div>

          <div className="py-3 flex items-center gap-3 opacity-60">
            <div className="w-10 h-10 rounded-full border-2 border-dashed border-[#15121D] flex items-center justify-center text-[#15121D]">
              <Plus className="w-4 h-4 stroke-[2]" />
            </div>
            <p className="text-sm font-bold text-[#6D6979]">Free slot</p>
          </div>
        </div>
      </div>

      {/* Discover Feature Callout */}
      <div
        onClick={onGoDiscover}
        className="cursor-pointer rounded-[22px] bg-[#FFE1CF] border-2 border-[#15121D] shadow-[3px_3px_0px_#15121D] p-4 flex items-center justify-between hover:translate-x-0.5 transition-transform"
      >
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-white border-2 border-[#15121D] flex items-center justify-center shadow-[2px_2px_0px_#15121D]">
            <Sparkles className="w-5 h-5 text-[#FF3D81]" />
          </div>
          <div>
            <span className="text-[10px] font-black uppercase tracking-wider text-[#C05621]">New Feature</span>
            <p className="text-sm font-black text-[#15121D]">Swipe on Discover</p>
          </div>
        </div>
        <ArrowRight className="w-5 h-5 text-[#15121D]" />
      </div>
    </div>
  );
}
