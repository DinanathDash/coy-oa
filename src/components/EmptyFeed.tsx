"use client";

import { CheckCircle2, RotateCcw } from "lucide-react";

interface EmptyFeedProps {
  onReset: () => void;
  isResetting?: boolean;
}

export default function EmptyFeed({ onReset, isResetting }: EmptyFeedProps) {
  return (
    <div className="w-full max-w-sm rounded-[24px] bg-white border-2 border-[#15121D] shadow-[4px_4px_0px_#15121D] p-8 text-center flex flex-col items-center justify-center my-auto">
      <div className="w-16 h-16 rounded-full bg-[#FFE4EF] border-2 border-[#15121D] shadow-[3px_3px_0px_#15121D] flex items-center justify-center mb-4">
        <CheckCircle2 className="w-8 h-8 text-[#FF3D81]" />
      </div>

      <h3 className="text-2xl font-black text-[#15121D] tracking-tight">
        You&apos;re all caught up!
      </h3>

      <p className="mt-2 text-sm text-[#6D6979] font-medium leading-relaxed max-w-xs">
        No more profiles left in Discover. You&apos;ve swiped through everyone currently seeded in your circle.
      </p>

      <div className="mt-6 w-full pt-4 border-t border-[#ECE9F2]">
        <button
          onClick={onReset}
          disabled={isResetting}
          className="coy-btn w-full flex items-center justify-center gap-2 py-3 px-4 rounded-full bg-[#FF3D81] hover:bg-[#D81E63] text-white font-black text-sm shadow-[3px_3px_0px_#15121D]"
        >
          <RotateCcw className={`w-4 h-4 ${isResetting ? "animate-spin" : ""}`} />
          <span>Reset Demo Profiles (30)</span>
        </button>
      </div>
    </div>
  );
}
