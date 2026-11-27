"use client";

import { useState } from "react";
import { Plus, Play, Compass, X, ArrowRight, Heart, Trash2, Check, Share2, ChevronDown, Gift } from "lucide-react";

interface HomeViewProps {
  onGoDiscover: () => void;
}

interface CrushItem {
  id: string;
  name: string;
  contact: string;
  hint?: string;
  status: string;
}

const CONTEXT_HINTS = [
  "Met in college / university",
  "Colleague / Workplace",
  "Gym / Fitness buddy",
  "Frequent coffee shop",
  "Mutual friend circle",
  "Met during trip / event",
  "No hint (Total mystery)",
];

const HOW_IT_WORKS_STEPS = [
  {
    step: 1,
    title: "1. Add your crush",
    description: "Enter their phone number or email secretly. It's stored safely in Coy's double-blind vault.",
    badge: "100% Private",
  },
  {
    step: 2,
    title: "2. We notify them anonymously",
    description: "They receive an SMS or ping saying someone who has their contact added them on Coy.",
    badge: "Zero Embarrassment",
  },
  {
    step: 3,
    title: "3. Optional Context Hint",
    description: "Add a subtle clue like 'Met in college' so they know roughly where to look without spoiling who you are.",
    badge: "Smart Clues",
  },
  {
    step: 4,
    title: "4. They add you too",
    description: "When they enter your number into their crush list or swipe right on you in Discover...",
    badge: "Mutual Intent",
  },
  {
    step: 5,
    title: "5. It's a Match!",
    description: "Both of you get notified simultaneously. Neither of you ever knows who liked first.",
    badge: "Double-Blind",
  },
  {
    step: 6,
    title: "6. Direct WhatsApp Connect",
    description: "Jump straight into a private conversation on WhatsApp and break the ice effortlessly.",
    badge: "Chat Instant",
  },
];

export default function HomeView({ onGoDiscover }: HomeViewProps) {
  const [maxSlots, setMaxSlots] = useState(3);
  const [crushes, setCrushes] = useState<CrushItem[]>([]);
  const [showAddModal, setShowAddModal] = useState(false);
  const [showWalkthroughModal, setShowWalkthroughModal] = useState(false);
  const [showSlotsModal, setShowSlotsModal] = useState(false);
  const [walkthroughStep, setWalkthroughStep] = useState(0);

  // Add crush form state matching Image 2
  const [crushName, setCrushName] = useState("");
  const [crushContact, setCrushContact] = useState("");
  const [isEmailMode, setIsEmailMode] = useState(false);
  const [selectedHint, setSelectedHint] = useState(CONTEXT_HINTS[0]);
  const [showHintDropdown, setShowHintDropdown] = useState(false);
  const [addedMessage, setAddedMessage] = useState(false);
  const [copiedLink, setCopiedLink] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 2500);
  };

  const handleAddCrush = (e: React.FormEvent) => {
    e.preventDefault();
    const finalContact = crushContact.trim();
    if (!finalContact) return;
    if (crushes.length >= maxSlots) {
      showToast("All slots full. Unlock more slots below.");
      return;
    }

    const newCrush: CrushItem = {
      id: Date.now().toString(),
      name: crushName.trim() || (isEmailMode ? finalContact : `+91 ${finalContact}`),
      contact: isEmailMode ? finalContact : (finalContact.startsWith("+") ? finalContact : `+91 ${finalContact}`),
      hint: selectedHint,
      status: "Anonymous ping queued",
    };

    setAddedMessage(true);
    setTimeout(() => {
      setCrushes((prev) => [...prev, newCrush]);
      setAddedMessage(false);
      setShowAddModal(false);
      setCrushName("");
      setCrushContact("");
      showToast("Secret crush added. Anonymous ping queued.");
    }, 800);
  };

  const handleRemoveCrush = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    setCrushes((prev) => prev.filter((c) => c.id !== id));
    showToast("Crush slot freed up.");
  };

  const handleCopyInvite = async () => {
    try {
      await navigator.clipboard.writeText("https://app.getcoy.com/i/demo");
      setCopiedLink(true);
      showToast("Invite link copied. Slot unlocked (+1)");
      if (maxSlots < 5) {
        setMaxSlots((prev) => prev + 1);
      }
      setTimeout(() => setCopiedLink(false), 2000);
    } catch {
      showToast("Link: app.getcoy.com/i/demo");
    }
  };

  const remainingSlots = Math.max(0, maxSlots - crushes.length);

  return (
    <div className="w-full max-w-[390px] mx-auto px-4 py-2 pb-24 flex flex-col gap-5 relative">
      {/* Toast Notification */}
      {toastMessage && (
        <div className="fixed top-16 left-1/2 -translate-x-1/2 z-50 px-4 py-2 rounded-full bg-[#15121D] text-white text-xs font-black shadow-[3px_3px_0px_#FF3D81] border border-white/20 animate-in fade-in slide-in-from-top duration-200 flex items-center gap-1.5">
          <Check className="w-3.5 h-3.5 text-[#25D366]" />
          <span>{toastMessage}</span>
        </div>
      )}

      {/* 1. Top Hero Card */}
      <div className="rounded-[22px] bg-white border-2 border-[#15121D] shadow-[4px_4px_0px_#15121D] overflow-hidden flex flex-col">
        {/* Top compartment: Lilac background with bold headline */}
        <div className="bg-[#E7E0FF] p-4 border-b-2 border-[#15121D]">
          <h2 className="text-[19px] sm:text-[20px] font-black text-[#15121D] leading-[1.25] tracking-tight">
            Find out if your crush<br />likes you back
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
              <span className="flex items-center gap-1.5">
                <span>They add you</span>
                <ArrowRight className="w-3 h-3 text-[#15121D]" />
                <span>Match</span>
              </span>
            </div>
          </div>

          <button
            onClick={() => {
              if (remainingSlots > 0) {
                setShowAddModal(true);
              } else {
                setShowSlotsModal(true);
              }
            }}
            className="coy-btn shrink-0 px-4 py-2 rounded-full bg-[#FF3D81] hover:bg-[#D81E63] text-[#15121D] text-xs font-black shadow-[2px_2px_0px_#15121D]"
          >
            Add crushes
          </button>
        </div>
      </div>

      {/* 2. Middle Section: "Your crushes" */}
      <div className="flex flex-col">
        <div className="flex items-center justify-between mb-3 px-1">
          <h3 className="text-xl font-black text-[#15121D] tracking-tight">
            Your crushes
          </h3>
          <span className="text-xs font-extrabold px-2.5 py-0.5 rounded-full bg-[#ECE9F2] text-[#6D6979]">
            {crushes.length}/{maxSlots}
          </span>
        </div>

        <div className="bg-white rounded-[22px] border-2 border-[#15121D] shadow-[3px_3px_0px_#15121D] divide-y divide-[#ECE9F2] px-4 py-1">
          {/* Active Added Crushes */}
          {crushes.map((crush, idx) => (
            <div
              key={crush.id}
              className="py-3.5 flex items-center justify-between group"
            >
              <div className="flex items-center gap-3.5 min-w-0">
                <div className="w-10 h-10 rounded-full bg-[#CBF4E0] border-2 border-[#15121D] shadow-[2px_2px_0px_#15121D] flex items-center justify-center text-[#0E8F48] shrink-0 font-black text-xs">
                  {idx + 1}
                </div>
                <div className="min-w-0">
                  <p className="text-sm font-black text-[#15121D] leading-none mb-1 truncate">
                    {crush.name}
                  </p>
                  <p className="text-[11px] text-[#0E8F48] font-semibold leading-none truncate">
                    {crush.contact} {crush.hint ? `• ${crush.hint}` : ""}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-[#FFE4EF] text-[#D81E63] border border-[#15121D]">
                  Secret
                </span>
                <button
                  onClick={(e) => handleRemoveCrush(crush.id, e)}
                  title="Remove crush"
                  className="p-1 rounded-full text-[#6D6979] hover:text-[#D92D3A] transition-colors"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>
          ))}

          {/* Add a crush CTA row if space available */}
          {remainingSlots > 0 && (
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

              {/* Pink notification dot */}
              <div className="w-2.5 h-2.5 rounded-full bg-[#FF3D81] shrink-0" />
            </div>
          )}

          {/* Remaining Free Slots */}
          {Array.from({ length: Math.max(0, remainingSlots - 1) }).map((_, idx) => (
            <div
              key={`free-${idx}`}
              onClick={() => setShowAddModal(true)}
              className="py-3.5 flex items-center gap-3.5 cursor-pointer opacity-75 hover:opacity-100 transition-opacity"
            >
              <div className="w-10 h-10 rounded-full border-2 border-dashed border-[#DDD8E8] flex items-center justify-center text-[#6D6979] shrink-0">
                <Plus className="w-4 h-4 stroke-[2]" />
              </div>
              <p className="text-sm font-bold text-[#6D6979]">Free slot</p>
            </div>
          ))}

          {/* Get more slots CTA */}
          <div
            onClick={() => setShowSlotsModal(true)}
            className="py-3.5 flex items-center justify-between cursor-pointer hover:opacity-90 transition-opacity"
          >
            <div className="flex items-center gap-3.5">
              <div className="w-10 h-10 rounded-full bg-[#FFE4EF] flex items-center justify-center text-[#FF3D81] shrink-0">
                <Plus className="w-5 h-5 stroke-[2.5]" />
              </div>
              <div>
                <p className="text-sm font-black text-[#15121D] leading-none mb-1">
                  Get more slots
                </p>
                <p className="text-xs text-[#6D6979] font-medium leading-none">
                  {maxSlots < 5 ? "Unlock up to 5 crush slots" : "Max slots reached"}
                </p>
              </div>
            </div>
            <span className="text-[11px] font-bold text-[#FF3D81] underline">
              Unlock
            </span>
          </div>
        </div>
      </div>

      {/* 3. Bottom Card: "How Coy works" */}
      <div
        onClick={() => {
          setWalkthroughStep(0);
          setShowWalkthroughModal(true);
        }}
        className="cursor-pointer rounded-[22px] bg-white border-2 border-[#15121D] shadow-[4px_4px_0px_#15121D] p-3.5 flex items-center justify-between hover:translate-y-[-1px] transition-transform"
      >
        <div className="flex items-center gap-3 min-w-0">
          {/* Stacked cards graphic */}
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

        {/* Circular pink play button */}
        <div className="w-9 h-9 rounded-full bg-[#FF3D81] border-2 border-[#15121D] shadow-[2px_2px_0px_#15121D] flex items-center justify-center text-[#15121D] shrink-0 ml-2">
          <Play className="w-4 h-4 fill-[#15121D] translate-x-0.5" />
        </div>
      </div>

      {/* Discover Promo Banner */}
      <button
        onClick={onGoDiscover}
        className="coy-btn w-full p-3 rounded-full bg-[#FFE4EF] hover:bg-[#FFD1E4] text-[#15121D] flex items-center justify-center gap-2 font-black text-xs shadow-[2px_2px_0px_#15121D]"
      >
        <Compass className="w-4 h-4 text-[#FF3D81]" />
        <span>New: Open &quot;Discover&quot; Swipe Deck</span>
        <ArrowRight className="w-3.5 h-3.5" />
      </button>

      {/* Interactive Add Crush Modal matching Image 2 */}
      {showAddModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm animate-in fade-in duration-150">
          <div className="w-full max-w-[350px] rounded-[28px] bg-white p-6 sm:p-7 shadow-2xl relative text-[#15121D]">
            {/* Header with Title and Pink-bordered Close Button matching Image 2 */}
            <div className="flex items-center justify-between mb-5">
              <h3 className="text-xl sm:text-2xl font-black text-[#15121D] tracking-tight">
                Add a crush
              </h3>
              <button
                type="button"
                onClick={() => setShowAddModal(false)}
                className="w-8 h-8 rounded-full border-2 border-[#FF3D81] flex items-center justify-center text-[#FF3D81] hover:bg-[#FFE4EF] transition-colors"
              >
                <X className="w-4 h-4 stroke-[2.5]" />
              </button>
            </div>

            <form onSubmit={handleAddCrush} className="flex flex-col gap-4">
              {/* Field 1: Name matching Image 2 */}
              <div>
                <label className="text-xs font-black text-[#15121D] mb-1.5 block">
                  Name
                </label>
                <input
                  type="text"
                  placeholder="Riya from 3rd floor"
                  value={crushName}
                  onChange={(e) => setCrushName(e.target.value)}
                  autoFocus
                  className="w-full h-12 px-4 rounded-[14px] bg-[#F6F4FA] text-xs sm:text-sm font-medium text-[#15121D] placeholder:text-[#A7A3B2] focus:outline-none focus:ring-2 focus:ring-[#FF3D81] box-border leading-normal"
                />
                <p className="text-[11px] text-[#6D6979] mt-1.5 font-medium">
                  Only you see this.
                </p>
              </div>

              {/* Field 2: Phone number / Email matching Image 2 */}
              <div>
                <label className="text-xs font-black text-[#15121D] mb-1.5 block">
                  {isEmailMode ? "Email address" : "Phone number"}
                </label>

                {isEmailMode ? (
                  <input
                    type="email"
                    placeholder="riya@example.com"
                    value={crushContact}
                    onChange={(e) => setCrushContact(e.target.value)}
                    required
                    className="w-full h-12 px-4 rounded-[14px] bg-[#F6F4FA] text-xs sm:text-sm font-medium text-[#15121D] placeholder:text-[#A7A3B2] focus:outline-none focus:ring-2 focus:ring-[#FF3D81] box-border leading-normal"
                  />
                ) : (
                  <div className="w-full h-12 px-3 rounded-[14px] bg-[#F6F4FA] flex items-center gap-2 box-border">
                    <div className="flex items-center gap-1 font-black text-xs sm:text-sm text-[#15121D] pr-2.5 border-r border-[#ECE9F2]">
                      <span>+91</span>
                      <ChevronDown className="w-3.5 h-3.5 text-[#6D6979]" />
                    </div>
                    <input
                      type="tel"
                      placeholder="98765 43210"
                      value={crushContact}
                      onChange={(e) => setCrushContact(e.target.value)}
                      required
                      className="flex-1 bg-transparent text-xs sm:text-sm font-medium text-[#15121D] placeholder:text-[#A7A3B2] focus:outline-none"
                    />
                  </div>
                )}
                <p className="text-[11px] text-[#6D6979] mt-1.5 font-medium">
                  It takes one slot.
                </p>
              </div>

              {/* Toggle Link matching Image 2 */}
              <div className="flex items-center justify-between">
                <button
                  type="button"
                  onClick={() => setIsEmailMode(!isEmailMode)}
                  className="text-xs font-black text-[#15121D] underline underline-offset-2 hover:text-[#FF3D81] transition-colors"
                >
                  {isEmailMode ? "Add by phone number" : "Add by email"}
                </button>

                <button
                  type="button"
                  onClick={() => setShowHintDropdown(!showHintDropdown)}
                  className="text-xs font-bold text-[#6D6979] hover:text-[#15121D] transition-colors flex items-center gap-1"
                >
                  <span>Hint: {selectedHint.split("/")[0]}</span>
                  <ChevronDown className="w-3 h-3" />
                </button>
              </div>

              {/* Optional Context Hint selector */}
              {showHintDropdown && (
                <div className="rounded-[14px] bg-[#F6F4FA] p-2 flex flex-col gap-1 border border-[#ECE9F2]">
                  {CONTEXT_HINTS.map((hint) => (
                    <button
                      key={hint}
                      type="button"
                      onClick={() => {
                        setSelectedHint(hint);
                        setShowHintDropdown(false);
                      }}
                      className={`text-left px-2.5 py-1.5 rounded-lg text-xs font-bold transition-colors ${
                        selectedHint === hint
                          ? "bg-white text-[#FF3D81] shadow-sm"
                          : "text-[#6D6979] hover:bg-white/60"
                      }`}
                    >
                      {hint}
                    </button>
                  ))}
                </div>
              )}

              {/* Submit Button matching Image 2 */}
              <button
                type="submit"
                disabled={!crushContact.trim() || addedMessage}
                className={`w-full h-12 rounded-full font-black text-xs sm:text-sm flex items-center justify-center transition-all mt-1 ${
                  crushContact.trim()
                    ? "bg-[#FF3D81] text-white shadow-[2px_2px_0px_#15121D] border-2 border-[#15121D] active:scale-98"
                    : "bg-[#EBE7F3] text-[#A7A3B2] cursor-not-allowed"
                }`}
              >
                {addedMessage ? "Crush Added" : "Add crush"}
              </button>

              {/* Microcopy reassurance matching Image 2 */}
              <p className="text-[11px] text-[#6D6979] text-center font-medium">
                Don&apos;t worry, they will not know it&apos;s you.
              </p>
            </form>
          </div>
        </div>
      )}

      {/* Interactive 6-Step Walkthrough Modal */}
      {showWalkthroughModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
          <div className="w-full max-w-sm rounded-[28px] bg-white p-6 shadow-2xl text-[#15121D] relative">
            <button
              onClick={() => setShowWalkthroughModal(false)}
              className="w-8 h-8 rounded-full border-2 border-[#FF3D81] flex items-center justify-center text-[#FF3D81] hover:bg-[#FFE4EF] absolute top-5 right-5"
            >
              <X className="w-4 h-4 stroke-[2.5]" />
            </button>

            <div className="flex items-center gap-2 mb-2">
              <span className="text-[11px] font-black px-2.5 py-0.5 rounded-full bg-[#FFE4EF] text-[#D81E63] border border-[#15121D]">
                {HOW_IT_WORKS_STEPS[walkthroughStep].badge}
              </span>
              <span className="text-xs text-[#6D6979] font-bold">
                Step {walkthroughStep + 1} of 6
              </span>
            </div>

            <h3 className="text-xl font-black text-[#15121D] mb-2">
              {HOW_IT_WORKS_STEPS[walkthroughStep].title}
            </h3>

            <p className="text-xs text-[#6D6979] font-medium leading-relaxed mb-6 min-h-[48px]">
              {HOW_IT_WORKS_STEPS[walkthroughStep].description}
            </p>

            <div className="flex items-center justify-between gap-2 border-t border-[#ECE9F2] pt-4">
              <button
                disabled={walkthroughStep === 0}
                onClick={() => setWalkthroughStep((prev) => Math.max(0, prev - 1))}
                className="coy-btn py-2 px-3 rounded-full bg-[#ECE9F2] text-xs font-bold border border-[#15121D] disabled:opacity-40"
              >
                Back
              </button>

              <div className="flex gap-1.5">
                {HOW_IT_WORKS_STEPS.map((_, i) => (
                  <div
                    key={i}
                    className={`w-2 h-2 rounded-full transition-all ${
                      i === walkthroughStep ? "w-5 bg-[#FF3D81]" : "bg-[#DDD8E8]"
                    }`}
                  />
                ))}
              </div>

              {walkthroughStep < 5 ? (
                <button
                  onClick={() => setWalkthroughStep((prev) => Math.min(5, prev + 1))}
                  className="coy-btn py-2 px-4 rounded-full bg-[#FF3D81] text-white text-xs font-black shadow-[2px_2px_0px_#15121D]"
                >
                  Next
                </button>
              ) : (
                <button
                  onClick={() => {
                    setShowWalkthroughModal(false);
                    onGoDiscover();
                  }}
                  className="coy-btn py-2 px-4 rounded-full bg-[#25D366] text-[#15121D] text-xs font-black shadow-[2px_2px_0px_#15121D]"
                >
                  Open Discover
                </button>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Interactive Get More Slots Modal */}
      {showSlotsModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
          <div className="w-full max-w-xs rounded-[28px] bg-white p-6 shadow-2xl text-[#15121D] relative">
            <button
              onClick={() => setShowSlotsModal(false)}
              className="w-8 h-8 rounded-full border-2 border-[#FF3D81] flex items-center justify-center text-[#FF3D81] hover:bg-[#FFE4EF] absolute top-5 right-5"
            >
              <X className="w-4 h-4 stroke-[2.5]" />
            </button>

            <div className="w-12 h-12 rounded-full bg-[#FFE4EF] flex items-center justify-center text-[#FF3D81] mb-3 mx-auto">
              <Gift className="w-6 h-6 text-[#FF3D81]" />
            </div>

            <h3 className="text-xl font-black text-center text-[#15121D] mb-1">
              Unlock Extra Slots
            </h3>
            <p className="text-xs text-[#6D6979] text-center mb-4">
              Coy gives you {maxSlots} slots to keep intent genuine. Share your invite link to claim bonus crush slots.
            </p>

            <div className="flex flex-col gap-2.5">
              <button
                onClick={handleCopyInvite}
                className="coy-btn flex items-center justify-center gap-2 w-full py-2.5 px-3 rounded-full bg-[#FF3D81] text-white text-xs font-black shadow-[2px_2px_0px_#15121D]"
              >
                <Share2 className="w-4 h-4" />
                <span>{copiedLink ? "Copied! Slot +1 Unlocked" : "Copy Invite Link (+1 Slot)"}</span>
              </button>

              <a
                href={`https://wa.me/?text=${encodeURIComponent(
                  "Hey! Check if someone added you on Coy: https://app.getcoy.com/i/demo"
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => {
                  if (maxSlots < 5) setMaxSlots((prev) => prev + 1);
                  showToast("Shared! Bonus slot unlocked.");
                }}
                className="coy-btn flex items-center justify-center gap-2 w-full py-2.5 px-3 rounded-full bg-[#25D366] text-[#15121D] text-xs font-black shadow-[2px_2px_0px_#15121D]"
              >
                <span>Share on WhatsApp</span>
              </a>

              <button
                onClick={() => setShowSlotsModal(false)}
                className="w-full py-2.5 rounded-full bg-[#F6F4FA] text-xs font-bold text-[#6D6979] hover:text-[#15121D] mt-1"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
