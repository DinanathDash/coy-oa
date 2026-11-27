"use client";

import { useState } from "react";
import { Plus, Play, Sparkles, X, ArrowRight, Heart } from "lucide-react";

interface HomeViewProps {
  onGoDiscover: () => void;
}

export default function HomeView({ onGoDiscover }: HomeViewProps) {
  const [showAddModal, setShowAddModal] = useState(false);
  const [crushInput, setCrushInput] = useState("");
  const [addedMessage, setAddedMessage] = useState(false);

  const handleAddCrush = (e: React.FormEvent) => {
    e.preventDefault();
    if (!crushInput.trim()) return;
    setAddedMessage(true);
    setTimeout(() => {
      setAddedMessage(false);
      setShowAddModal(false);
      setCrushInput("");
    }, 1500);
  };

  return (
    <div className="w-full max-w-[390px] mx-auto px-4 py-2 pb-24 flex flex-col gap-5">
      {/* 1. Top Hero Card matching Image 1 */}
      <div className="rounded-[22px] bg-white border-2 border-[#15121D] shadow-[4px_4px_0px_#15121D] overflow-hidden flex flex-col">
        {/* Top compartment: Lilac background with bold headline */}
        <div className="bg-[#E7E0FF] p-4 border-b-2 border-[#15121D]">
          <h2 className="text-[19px] sm:text-[20px] font-black text-[#15121D] leading-[1.25] tracking-tight">
            Find out if your crush<br />likes you back 👀
          </h2>
        </div>

        {/* Bottom compartment: White background with 3 steps and Add crushes button */}
        <div className="p-4 flex items-end justify-between gap-3 bg-white">
          <div className="flex flex-col gap-1.5 text-xs font-bold text-[#15121D]">
            <div className="flex items-center gap-2">
              <span className="w-4 h-4 rounded-full bg-transparent flex items-center justify-center font-black text-[11px] text-[#15121D]">
                1
              </span>
              <span>Add them</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="w-4 h-4 rounded-full bg-transparent flex items-center justify-center font-black text-[11px] text-[#15121D]">
                2
              </span>
              <span>We notify them anonymously</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="w-4 h-4 rounded-full bg-transparent flex items-center justify-center font-black text-[11px] text-[#15121D]">
                3
              </span>
              <span>They add you → Match</span>
            </div>
          </div>

          <button
            onClick={() => setShowAddModal(true)}
            className="coy-btn shrink-0 px-4 py-2 rounded-full bg-[#FF3D81] hover:bg-[#D81E63] text-[#15121D] text-xs font-black shadow-[2px_2px_0px_#15121D]"
          >
            Add crushes
          </button>
        </div>
      </div>

      {/* 2. Middle Section: "Your crushes" matching Image 1 */}
      <div className="flex flex-col">
        <div className="flex items-center justify-between mb-3 px-1">
          <h3 className="text-xl font-black text-[#15121D] tracking-tight">
            Your crushes
          </h3>
          <span className="text-xs font-extrabold px-2.5 py-0.5 rounded-full bg-[#ECE9F2] text-[#6D6979]">
            0/3
          </span>
        </div>

        <div className="bg-white rounded-[22px] border-2 border-[#15121D] shadow-[3px_3px_0px_#15121D] divide-y divide-[#ECE9F2] px-4 py-1">
          {/* Item 1: Add a crush */}
          <div
            onClick={() => setShowAddModal(true)}
            className="py-3.5 flex items-center justify-between cursor-pointer hover:opacity-90 transition-opacity"
          >
            <div className="flex items-center gap-3.5">
              <div className="w-10 h-10 rounded-full bg-[#FF3D81] border-2 border-[#15121D] shadow-[2px_2px_0px_#15121D] flex items-center justify-center text-[#15121D] shrink-0">
                <Plus className="w-5 h-5 stroke-[3]" />
              </div>
              <div>
                <p className="text-sm font-black text-[#15121D] leading-none mb-1">
                  Add a crush
                </p>
                <p className="text-xs text-[#6D6979] font-medium leading-none">
                  By phone number or email
                </p>
              </div>
            </div>

            {/* Pink notification dot matching Image 1 */}
            <div className="w-2.5 h-2.5 rounded-full bg-[#FF3D81] shrink-0" />
          </div>

          {/* Item 2: Free slot */}
          <div
            onClick={() => setShowAddModal(true)}
            className="py-3.5 flex items-center gap-3.5 cursor-pointer opacity-75 hover:opacity-100 transition-opacity"
          >
            <div className="w-10 h-10 rounded-full border-2 border-dashed border-[#DDD8E8] flex items-center justify-center text-[#6D6979] shrink-0">
              <Plus className="w-4 h-4 stroke-[2]" />
            </div>
            <p className="text-sm font-bold text-[#6D6979]">Free slot</p>
          </div>

          {/* Item 3: Free slot */}
          <div
            onClick={() => setShowAddModal(true)}
            className="py-3.5 flex items-center gap-3.5 cursor-pointer opacity-75 hover:opacity-100 transition-opacity"
          >
            <div className="w-10 h-10 rounded-full border-2 border-dashed border-[#DDD8E8] flex items-center justify-center text-[#6D6979] shrink-0">
              <Plus className="w-4 h-4 stroke-[2]" />
            </div>
            <p className="text-sm font-bold text-[#6D6979]">Free slot</p>
          </div>

          {/* Item 4: Get more slots */}
          <div
            onClick={() => setShowAddModal(true)}
            className="py-3.5 flex items-center gap-3.5 cursor-pointer hover:opacity-90 transition-opacity"
          >
            <div className="w-10 h-10 rounded-full bg-[#FFE4EF] flex items-center justify-center text-[#FF3D81] shrink-0">
              <Plus className="w-5 h-5 stroke-[2.5]" />
            </div>
            <div>
              <p className="text-sm font-black text-[#15121D] leading-none mb-1">
                Get more slots
              </p>
              <p className="text-xs text-[#6D6979] font-medium leading-none">
                Add more people to your list
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* 3. Bottom Card: "How Coy works" matching Image 1 */}
      <div
        onClick={onGoDiscover}
        className="cursor-pointer rounded-[22px] bg-white border-2 border-[#15121D] shadow-[4px_4px_0px_#15121D] p-3.5 flex items-center justify-between hover:translate-y-[-1px] transition-transform"
      >
        <div className="flex items-center gap-3 min-w-0">
          {/* Stacked cards graphic matching Image 1 */}
          <div className="relative w-12 h-10 shrink-0">
            <div className="absolute left-0 top-1 w-6 h-8 rounded-md bg-[#FFE45C] border border-[#15121D] -rotate-12" />
            <div className="absolute left-2.5 top-0.5 w-6 h-8 rounded-md bg-[#FFE1CF] border border-[#15121D] -rotate-3" />
            <div className="absolute left-5 top-0 w-6 h-8 rounded-md bg-[#FF3D81] border border-[#15121D] rotate-6 flex items-center justify-center shadow-[1px_1px_0px_#15121D]">
              <Heart className="w-3 h-3 text-white fill-white" />
            </div>
          </div>

          <div className="min-w-0">
            <p className="text-sm font-black text-[#15121D] leading-none mb-1 truncate">
              How Coy works
            </p>
            <p className="text-[11px] text-[#6D6979] font-medium leading-snug line-clamp-1">
              Follow one crush from add to match, in 6 quick taps.
            </p>
          </div>
        </div>

        {/* Circular pink play button matching Image 1 */}
        <div className="w-9 h-9 rounded-full bg-[#FF3D81] border-2 border-[#15121D] shadow-[2px_2px_0px_#15121D] flex items-center justify-center text-[#15121D] shrink-0 ml-2">
          <Play className="w-4 h-4 fill-[#15121D] translate-x-0.5" />
        </div>
      </div>

      {/* Discover Promo Banner */}
      <button
        onClick={onGoDiscover}
        className="coy-btn w-full p-3 rounded-full bg-[#FFE4EF] hover:bg-[#FFD1E4] text-[#15121D] flex items-center justify-center gap-2 font-black text-xs shadow-[2px_2px_0px_#15121D]"
      >
        <Sparkles className="w-4 h-4 text-[#FF3D81]" />
        <span>New: Open &quot;Discover&quot; Swipe Deck</span>
        <ArrowRight className="w-3.5 h-3.5" />
      </button>

      {/* Interactive Add Crush Modal */}
      {showAddModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
          <div className="w-full max-w-xs rounded-[24px] bg-white border-2 border-[#15121D] shadow-[6px_6px_0px_#15121D] p-5 text-[#15121D] relative">
            <button
              onClick={() => setShowAddModal(false)}
              className="absolute top-4 right-4 p-1 rounded-full bg-[#F6F4FA] border border-[#15121D]"
            >
              <X className="w-4 h-4" />
            </button>

            <h3 className="text-xl font-black text-[#15121D] mb-1">Add a crush</h3>
            <p className="text-xs text-[#6D6979] mb-4">
              Enter their phone or email. They won&apos;t know it was you unless they add you too.
            </p>

            <form onSubmit={handleAddCrush} className="flex flex-col gap-3">
              <input
                type="text"
                placeholder="+91 98765 43210 or name@email.com"
                value={crushInput}
                onChange={(e) => setCrushInput(e.target.value)}
                required
                className="w-full p-2.5 text-xs font-bold rounded-xl border-2 border-[#15121D] focus:outline-none focus:ring-2 focus:ring-[#FF3D81]"
              />

              <button
                type="submit"
                className="coy-btn w-full py-2.5 rounded-full bg-[#FF3D81] text-white text-xs font-black shadow-[2px_2px_0px_#15121D]"
              >
                {addedMessage ? "Crush Added Secretly! ✨" : "Add Secret Crush"}
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
