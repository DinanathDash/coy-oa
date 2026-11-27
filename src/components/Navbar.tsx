"use client";

import Image from "next/image";
import { RotateCcw } from "lucide-react";

interface NavbarProps {
  onReset: () => void;
  isResetting?: boolean;
}

export default function Navbar({ onReset, isResetting }: NavbarProps) {
  return (
    <header className="sticky top-0 z-30 w-full bg-white/90 backdrop-blur-md border-b-2 border-[#15121D]">
      <div className="max-w-md mx-auto px-4 h-14 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Image
            src="/coy-wordmark.svg"
            alt="Coy"
            width={78}
            height={28}
            priority
            className="h-7 w-auto"
          />
        </div>

        <button
          onClick={onReset}
          disabled={isResetting}
          title="Reset demo data (reloads 30 profiles)"
          className="coy-btn flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#FFE4EF] hover:bg-[#FFD1E4] text-[#15121D] text-xs font-bold"
        >
          <RotateCcw className={`w-3.5 h-3.5 ${isResetting ? "animate-spin" : ""}`} />
          <span>Reset Demo</span>
        </button>
      </div>
    </header>
  );
}
