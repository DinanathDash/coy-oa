"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { RotateCcw } from "lucide-react";

interface NavbarProps {
  onReset?: () => void | Promise<void>;
  isResetting?: boolean;
}

export default function Navbar({ onReset, isResetting: externalResetting }: NavbarProps) {
  const router = useRouter();
  const [internalResetting, setInternalResetting] = useState(false);

  const isResetting = externalResetting || internalResetting;

  const handleReset = async () => {
    if (onReset) {
      await onReset();
      return;
    }

    try {
      setInternalResetting(true);
      await fetch("/api/reset", { method: "POST" });
      router.refresh();
      window.location.reload();
    } catch (err) {
      console.error("Failed to reset:", err);
    } finally {
      setInternalResetting(false);
    }
  };

  return (
    <header className="sticky top-0 z-30 w-full bg-white/90 backdrop-blur-md border-b-2 border-[#15121D]">
      <div className="max-w-md mx-auto px-4 h-14 flex items-center justify-between">
        <Link
          href="/"
          title="Coy Home"
          className="flex items-center gap-2 hover:opacity-85 transition-opacity active:scale-98"
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/coy-wordmark.svg"
            alt="Coy"
            className="h-7 w-auto object-contain select-none"
          />
        </Link>

        <button
          onClick={handleReset}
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
