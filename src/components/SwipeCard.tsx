"use client";

import { useState } from "react";
import { motion, useMotionValue, useTransform, PanInfo } from "framer-motion";
import { MapPin, Sparkles } from "lucide-react";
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
  const rotate = useTransform(x, [-200, 0, 200], [-12, 0, 12]);

  // Stamp opacities
  const likeOpacity = useTransform(x, [20, 100], [0, 1]);
  const nopeOpacity = useTransform(x, [-20, -100], [0, 1]);

  // Handle drag end threshold
  const handleDragEnd = (_: any, info: PanInfo) => {
    const threshold = 100;
    if (info.offset.x > threshold) {
      setExitX(600);
      onSwipe("like");
    } else if (info.offset.x < -threshold) {
      setExitX(-600);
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
          ? { x: exitX, opacity: 0, transition: { duration: 0.28, ease: "easeOut" } }
          : { scale: isFront ? 1 : 0.96, y: isFront ? 0 : 8 }
      }
      transition={{ type: "spring", stiffness: 350, damping: 25 }}
      className="w-full max-w-sm h-[520px] select-none cursor-grab active:cursor-grabbing rounded-[22px] bg-white border-2 border-[#15121D] shadow-[4px_4px_0px_#15121D] overflow-hidden flex flex-col relative"
    >
      {/* LIKE Stamp */}
      {isFront && (
        <motion.div
          style={{ opacity: likeOpacity }}
          className="pointer-events-none absolute top-6 right-6 z-20 px-3.5 py-1.5 rounded-xl border-[3px] border-[#FF3D81] bg-white/95 shadow-[3px_3px_0px_#FF3D81] rotate-12"
        >
          <span className="text-xl font-black text-[#FF3D81] tracking-wider uppercase">
            LIKE ❤️
          </span>
        </motion.div>
      )}

      {/* NOPE Stamp */}
      {isFront && (
        <motion.div
          style={{ opacity: nopeOpacity }}
          className="pointer-events-none absolute top-6 left-6 z-20 px-3.5 py-1.5 rounded-xl border-[3px] border-[#15121D] bg-white/95 shadow-[3px_3px_0px_#15121D] -rotate-12"
        >
          <span className="text-xl font-black text-[#15121D] tracking-wider uppercase">
            PASS ✖️
          </span>
        </motion.div>
      )}

      {/* Profile Photo */}
      <div className="relative w-full h-[320px] bg-[#ECE9F2] overflow-hidden">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={profile.photo}
          alt={profile.name}
          className="w-full h-full object-cover pointer-events-none"
          loading="eager"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent pointer-events-none" />

        {/* Floating Identity Pill */}
        <div className="absolute bottom-3 left-3 right-3 text-white">
          <div className="flex items-baseline gap-2">
            <h2 className="text-2xl font-black tracking-tight drop-shadow-md">
              {profile.name}
            </h2>
            <span className="text-xl font-extrabold opacity-95">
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
      <div className="p-4 flex-1 flex flex-col justify-between bg-white">
        <p className="text-sm text-[#15121D] font-medium leading-snug line-clamp-2">
          {profile.bio}
        </p>

        {/* Interests Pills */}
        <div className="flex flex-wrap gap-1.5 pt-2">
          {profile.interests.map((interest, idx) => (
            <span
              key={idx}
              className={`text-[11px] font-bold px-2.5 py-1 rounded-full border border-[#15121D] shadow-[1px_1px_0px_#15121D] ${
                PASTEL_COLORS[idx % PASTEL_COLORS.length]
              }`}
            >
              {interest}
            </span>
          ))}
        </div>

        {/* Coy Verification Micro-Badge */}
        <div className="pt-2 flex items-center justify-between text-[11px] text-[#6D6979] border-t border-[#ECE9F2] mt-2">
          <span className="flex items-center gap-1 font-semibold">
            <Sparkles className="w-3 h-3 text-[#FF3D81]" />
            100% Anonymous on Coy
          </span>
          <span className="text-[10px] font-mono text-[#6D6979]">Double-Blind</span>
        </div>
      </div>
    </motion.div>
  );
}
