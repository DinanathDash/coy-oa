"use client";

import { motion, AnimatePresence } from "framer-motion";
import { PublicProfile } from "@/lib/db";
import { MessageCircle, Heart, X } from "lucide-react";

interface MatchModalProps {
  matchedProfile: PublicProfile | null;
  onClose: () => void;
}

export default function MatchModal({ matchedProfile, onClose }: MatchModalProps) {
  if (!matchedProfile) return null;

  const initial = matchedProfile.name.charAt(0);

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
        <motion.div
          initial={{ scale: 0.85, opacity: 0, y: 20 }}
          animate={{ scale: 1, opacity: 1, y: 0 }}
          exit={{ scale: 0.85, opacity: 0, y: 20 }}
          transition={{ type: "spring", stiffness: 380, damping: 26 }}
          className="relative w-full max-w-sm rounded-[24px] bg-[#FF3D81] border-2 border-[#15121D] shadow-[6px_6px_0px_#15121D] p-6 text-center text-[#15121D] overflow-hidden"
        >
          {/* Close X */}
          <button
            onClick={onClose}
            className="absolute top-4 right-4 p-1 rounded-full bg-white border-2 border-[#15121D] shadow-[2px_2px_0px_#15121D] hover:bg-[#F6F4FA] transition-transform active:scale-95"
          >
            <X className="w-4 h-4 text-[#15121D] stroke-[2.5]" />
          </button>

          {/* Overlapping Venn Circles Graphic */}
          <div className="flex items-center justify-center pt-2 pb-4">
            <div className="relative flex items-center">
              {/* You circle */}
              <div className="w-16 h-16 rounded-full bg-[#FFE1CF] border-2 border-[#15121D] shadow-[2px_2px_0px_#15121D] flex items-center justify-center z-10 font-black text-sm">
                You
              </div>

              {/* Heart Pill overlap */}
              <div className="absolute left-1/2 -translate-x-1/2 z-20 w-8 h-8 rounded-full bg-white border-2 border-[#15121D] shadow-[1px_1px_0px_#15121D] flex items-center justify-center">
                <Heart className="w-4 h-4 text-[#FF3D81] fill-[#FF3D81]" />
              </div>

              {/* Crush circle */}
              <div className="w-16 h-16 -ml-4 rounded-full bg-[#D7ECFF] border-2 border-[#15121D] shadow-[2px_2px_0px_#15121D] flex items-center justify-center z-10 font-black text-lg overflow-hidden">
                {matchedProfile.photo ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={matchedProfile.photo}
                    alt={matchedProfile.name}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  initial
                )}
              </div>
            </div>
          </div>

          {/* Heading */}
          <h2 className="text-3xl font-black tracking-tight text-[#15121D]">
            It&apos;s a match!
          </h2>

          <p className="mt-2 text-sm font-bold text-[#15121D]/90 max-w-xs mx-auto">
            You and <span className="underline decoration-2">{matchedProfile.name}</span> added each other.
          </p>

          <p className="mt-1 text-xs text-[#15121D]/75">
            {matchedProfile.city_or_college}
          </p>

          {/* CTAs */}
          <div className="mt-6 flex flex-col gap-2.5">
            <a
              href={`https://wa.me/?text=${encodeURIComponent(
                `Hey ${matchedProfile.name}! We just matched on Coy ❤️`
              )}`}
              target="_blank"
              rel="noopener noreferrer"
              className="coy-btn flex items-center justify-center gap-2 w-full py-3 px-4 rounded-full bg-[#25D366] text-[#15121D] font-black text-base shadow-[3px_3px_0px_#15121D]"
            >
              <MessageCircle className="w-5 h-5 fill-[#15121D] text-[#25D366]" />
              <span>Say hi on WhatsApp</span>
            </a>

            <button
              onClick={onClose}
              className="coy-btn w-full py-2.5 px-4 rounded-full bg-white hover:bg-[#F6F4FA] text-[#15121D] font-black text-sm shadow-[2px_2px_0px_#15121D]"
            >
              Keep Discovering
            </button>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
