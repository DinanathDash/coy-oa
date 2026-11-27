"use client";

import { useEffect, useState, useCallback } from "react";
import { useRouter } from "next/navigation";
import { PublicProfile } from "@/lib/db";
import Navbar from "@/components/Navbar";
import BottomNav from "@/components/BottomNav";
import MatchesView from "@/components/MatchesView";
import MatchModal from "@/components/MatchModal";
import { Loader2 } from "lucide-react";

interface MatchItem extends PublicProfile {
  matchedAt: string;
}

export default function ChatsPage() {
  const router = useRouter();
  const [matches, setMatches] = useState<MatchItem[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [matchedProfile, setMatchedProfile] = useState<PublicProfile | null>(null);

  const loadMatches = useCallback(async () => {
    try {
      setIsLoading(true);
      const res = await fetch("/api/matches");
      const data = await res.json();
      if (data.success) {
        setMatches(data.matches || []);
      }
    } catch (err) {
      console.error("Failed to fetch matches:", err);
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    loadMatches();
  }, [loadMatches]);

  return (
    <div className="min-h-[100dvh] bg-[#F6F4FA] flex flex-col justify-between text-[#15121D] select-none">
      <Navbar onReset={loadMatches} />

      {/* Main Container: justify-start so content starts naturally from the top matching Image 1 */}
      <main className="flex-1 flex flex-col justify-start items-center w-full px-3 py-2 overflow-x-hidden">
        {isLoading ? (
          <div className="flex flex-col items-center justify-center gap-3 my-auto py-12">
            <Loader2 className="w-8 h-8 text-[#FF3D81] animate-spin" />
            <p className="text-xs font-bold text-[#6D6979]">Loading chats...</p>
          </div>
        ) : (
          <MatchesView
            matches={matches}
            onOpenMatch={(profile) => setMatchedProfile(profile)}
            onGoDiscover={() => router.push("/discover")}
            onGoHome={() => router.push("/")}
          />
        )}
      </main>

      {/* Match Celebration Modal */}
      <MatchModal
        matchedProfile={matchedProfile}
        onClose={() => setMatchedProfile(null)}
      />

      <BottomNav matchesCount={matches.length} />
    </div>
  );
}
