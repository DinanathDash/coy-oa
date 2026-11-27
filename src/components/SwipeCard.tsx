"use client";

import { useState } from "react";
import { motion, useMotionValue, useTransform, PanInfo } from "framer-motion";
import { MapPin, ShieldCheck, Heart, X } from "lucide-react";
import { PublicProfile } from "@/lib/db";

interface SwipeCardProps {
  profile: PublicProfile;
  isFront: boolean;
  onSwipe: (action: "like" | "pass") => void;
}

const PASTEL_COLORS = [
  "bg-[#FFE4EF] text-[#D81E63]",
  "bg-[#E7E0FF] text-[#553C9A]",
  "bg-[#FFE1CF] text-[#C05621]",
  "bg-[#CBF4E0] text-[#0E8F48]",
  "bg-[#D7ECFF] text-[#2B6CB0]",
];

export default function SwipeCard({ profile, isFront, onSwipe }: SwipeCardProps) {
  const [exitX, setExitX] = useState<number | null>(null);
  const x = useMotionValue(0);

  // Card rotation based on drag position
  const rotate = useTransform(x, [-200, 0, 200], [-10, 0, 10]);

  // Stamp opacities
  const likeOpacity = useTransform(x, [20, 100], [0, 1]);
  const nopeOpacity = useTransform(x, [-20, -100], [0, 1]);

  // Handle drag end threshold
  const handleDragEnd = (_: any, info: PanInfo) => {
    const threshold = 80;
    if (info.offset.x > threshold) {
      setExitX(500);
      onSwipe("like");
    } else if (info.offset.x < -threshold) {
      setExitX(-500);
      onSwipe("pass");
    }
  };

  return (
    <motion.div
      style={{
        gridRow: 1,
        gridColumn: 1,
        x: isFront ? x : 0,
        rotate: isFront ? rotate : 0,
        zIndex: isFront ? 10 : 5,
      }}
      drag={isFront ? "x" : false}
      dragConstraints={{ left: 0, right: 0 }}
      dragElastic={0.8}
      onDragEnd={handleDragEnd}
      animate={
        exitX !== null
          ? { x: exitX, opacity: 0, transition: { duration: 0.25, ease: "easeOut" } }
          : { scale: isFront ? 1 : 0.96, y: isFront ? 0 : 8 }
      }
      transition={{ type: "spring", stiffness: 350, damping: 25 }}
      className="w-full max-w-[360px] h-[min(510px,calc(100dvh-200px))] select-none cursor-grab active:cursor-grabbing rounded-[22px] bg-white border-2 border-[#15121D] shadow-[4px_4px_0px_#15121D] overflow-hidden flex flex-col relative"
    >
      {/* LIKE Stamp on the LEFT */}
      {isFront && (
        <motion.div
          style={{ opacity: likeOpacity }}
          className="pointer-events-none absolute top-5 left-5 z-20 px-3 py-1 rounded-xl border-[3px] border-[#FF3D81] bg-white/95 shadow-[3px_3px_0px_#FF3D81] -rotate-12 flex items-center gap-1.5"
        >
          <span className="text-lg sm:text-xl font-black text-[#FF3D81] tracking-wider uppercase">
            LIKE
          </span>
          <Heart className="w-5 h-5 fill-[#FF3D81] text-[#FF3D81]" />
        </motion.div>
      )}

      {/* NOPE/PASS Stamp on the RIGHT */}
      {isFront && (
        <motion.div
          style={{ opacity: nopeOpacity }}
          className="pointer-events-none absolute top-5 right-5 z-20 px-3 py-1 rounded-xl border-[3px] border-[#15121D] bg-white/95 shadow-[3px_3px_0px_#15121D] rotate-12 flex items-center gap-1.5"
        >
          <span className="text-lg sm:text-xl font-black text-[#15121D] tracking-wider uppercase">
            PASS
          </span>
          <X className="w-5 h-5 text-[#15121D] stroke-[3]" />
        </motion.div>
      )}

      {/* Profile Photo */}
      <div className="relative w-full flex-1 min-h-[220px] bg-[#ECE9F2] overflow-hidden">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={profile.photo}
          alt={profile.name}
          className="w-full h-full object-cover pointer-events-none"
          loading="eager"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent pointer-events-none" />

        {/* Floating Identity Pill */}
        <div className="absolute bottom-2.5 left-3.5 right-3.5 text-white">
          <div className="flex items-baseline gap-2">
            <h2 className="text-xl sm:text-2xl font-black tracking-tight drop-shadow-md">
              {profile.name}
            </h2>
            <span className="text-lg sm:text-xl font-extrabold opacity-95">
              {profile.age}
            </span>
          </div>

          <div className="flex items-center gap-1.5 text-xs font-semibold text-white/90 mt-0.5">
            <MapPin className="w-3.5 h-3.5 shrink-0 text-[#FF3D81]" />
            <span className="truncate">{profile.city_or_college}</span>
          </div>
        </div>
      </div>

      {/* Profile Bio & Details */}
      <div className="p-3.5 flex flex-col justify-between bg-white shrink-0">
        <p className="text-xs sm:text-sm text-[#15121D] font-medium leading-snug line-clamp-2">
          {profile.bio}
        </p>

        {/* Interests Pills */}
        <div className="flex flex-wrap gap-1.5 pt-2">
          {profile.interests.slice(0, 3).map((interest, idx) => (
            <span
              key={idx}
              className={`text-[10px] sm:text-[11px] font-bold px-2.5 py-0.5 rounded-full border border-[#15121D] shadow-[1px_1px_0px_#15121D] ${
                PASTEL_COLORS[idx % PASTEL_COLORS.length]
              }`}
            >
              {interest}
            </span>
          ))}
        </div>

        {/* Coy Double-Blind Badge */}
        <div className="pt-2 flex items-center justify-between text-[10px] text-[#6D6979] border-t border-[#ECE9F2] mt-2">
          <span className="flex items-center gap-1 font-semibold">
            <ShieldCheck className="w-3.5 h-3.5 text-[#FF3D81]" />
            100% Anonymous on Coy
          </span>
          <span className="font-mono text-[#6D6979]">Double-Blind</span>
        </div>
      </div>
    </motion.div>
  );
}
