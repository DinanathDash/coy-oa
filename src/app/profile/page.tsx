"use client";

import Navbar from "@/components/Navbar";
import BottomNav from "@/components/BottomNav";
import ProfileView from "@/components/ProfileView";

export default function ProfilePage() {
  const handleReset = async () => {
    try {
      await fetch("/api/reset", { method: "POST" });
    } catch (err) {
      console.error("Failed to reset:", err);
    }
  };

  return (
    <div className="min-h-[100dvh] bg-[#F6F4FA] flex flex-col justify-between text-[#15121D] select-none">
      <Navbar onReset={handleReset} />

      <main className="flex-1 flex flex-col justify-start items-center w-full px-3 py-2 overflow-x-hidden">
        <ProfileView onReset={handleReset} />
      </main>

      <BottomNav />
    </div>
  );
}
