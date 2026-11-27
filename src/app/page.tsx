"use client";

import { useRouter } from "next/navigation";
import Navbar from "@/components/Navbar";
import BottomNav from "@/components/BottomNav";
import HomeView from "@/components/HomeView";

export default function HomePage() {
  const router = useRouter();

  return (
    <div className="min-h-[100dvh] bg-[#F6F4FA] flex flex-col justify-between text-[#15121D] select-none">
      <Navbar />

      <main className="flex-1 flex flex-col justify-start items-center w-full px-3 py-2 overflow-x-hidden">
        <HomeView onGoDiscover={() => router.push("/discover")} />
      </main>

      <BottomNav />
    </div>
  );
}
