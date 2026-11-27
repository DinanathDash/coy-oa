"use client";

import { useEffect, useState, useCallback } from "react";
import { PublicProfile } from "@/lib/db";
import Navbar from "@/components/Navbar";
import BottomNav, { TabType } from "@/components/BottomNav";
import SwipeCard from "@/components/SwipeCard";
import MatchModal from "@/components/MatchModal";
import EmptyFeed from "@/components/EmptyFeed";
import MatchesView from "@/components/MatchesView";
import HomeView from "@/components/HomeView";
import ProfileView from "@/components/ProfileView";
import { X, Heart, Sparkles, Loader2 } from "lucide-react";

interface MatchItem extends PublicProfile {
  matchedAt: string;
}

export default function App() {
  const [currentTab, setCurrentTab] = useState<TabType>("discover");
  const [feed, setFeed] = useState<PublicProfile[]>([]);
  const [matches, setMatches] = useState<MatchItem[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isResetting, setIsResetting] = useState(false);
  const [matchedProfile, setMatchedProfile] = useState<PublicProfile | null>(null);

  // Fetch initial feed & matches
  const loadData = useCallback(async () => {
    try {
      setIsLoading(true);
      const [feedRes, matchesRes] = await Promise.all([
        fetch("/api/feed"),
        fetch("/api/matches"),
      ]);

      const feedData = await feedRes.json();
      const matchesData = await matchesRes.json();

      if (feedData.success) {
        setFeed(feedData.profiles || []);
      }
      if (matchesData.success) {
        setMatches(matchesData.matches || []);
      }
    } catch (err) {
      console.error("Failed to fetch feed or matches:", err);
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    loadData();
  }, [loadData]);

  // Handle Swipe (Like or Pass)
  const handleSwipe = async (action: "like" | "pass") => {
    if (feed.length === 0) return;

    const currentCard = feed[0];
    // Optimistically pop card
    setFeed((prev) => prev.slice(1));

    try {
      const res = await fetch("/api/swipe", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          profileId: currentCard.id,
          action,
        }),
      });

      const data = await res.json();
      if (data.success && data.isMatch) {
        // Trigger celebration modal and update matches count
        setMatchedProfile(data.matchedProfile || currentCard);
        setMatches((prev) => [
          { ...(data.matchedProfile || currentCard), matchedAt: new Date().toISOString() },
          ...prev,
        ]);
      }
    } catch (err) {
      console.error("Error submitting swipe:", err);
    }
  };

  // Keyboard navigation for desktop: Left Arrow = Pass, Right Arrow = Like
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (currentTab !== "discover" || feed.length === 0 || matchedProfile !== null) {
        return;
      }
      if (e.key === "ArrowLeft") {
        e.preventDefault();
        handleSwipe("pass");
      } else if (e.key === "ArrowRight") {
        e.preventDefault();
        handleSwipe("like");
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [currentTab, feed, matchedProfile]);

  // Reset Demo
  const handleReset = async () => {
    try {
      setIsResetting(true);
      await fetch("/api/reset", { method: "POST" });
      await loadData();
    } catch (err) {
      console.error("Failed to reset:", err);
    } finally {
      setIsResetting(false);
    }
  };

  return (
    <div className="min-h-[100dvh] bg-[#F6F4FA] flex flex-col justify-between text-[#15121D] select-none">
      {/* Top Navbar */}
      <Navbar onReset={handleReset} isResetting={isResetting} />

      {/* Main Tab Views */}
      <main className="flex-1 flex flex-col justify-center items-center w-full px-3 py-2 overflow-x-hidden">
        {isLoading ? (
          <div className="flex flex-col items-center justify-center gap-3 my-auto">
            <Loader2 className="w-8 h-8 text-[#FF3D81] animate-spin" />
            <p className="text-xs font-bold text-[#6D6979]">Loading profiles...</p>
          </div>
        ) : currentTab === "discover" ? (
          <div className="w-full max-w-[360px] flex flex-col items-center flex-1 justify-center relative pb-20">
            {feed.length === 0 ? (
              <EmptyFeed onReset={handleReset} isResetting={isResetting} />
            ) : (
              <>
                {/* Discover Header Micro-hint */}
                <div className="w-full mb-2 flex items-center justify-between px-1">
                  <div className="flex items-center gap-1.5 text-xs font-black text-[#15121D]">
                    <Sparkles className="w-4 h-4 text-[#FF3D81]" />
                    <span>Discover</span>
                  </div>
                  <span className="text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-white border border-[#15121D] shadow-[1px_1px_0px_#15121D]">
                    {feed.length} remaining
                  </span>
                </div>

                {/* Card Stack */}
                <div className="w-full grid place-items-center relative">
                  {/* Next card in stack (preview underneath) */}
                  {feed.length > 1 && (
                    <SwipeCard
                      key={feed[1].id}
                      profile={feed[1]}
                      isFront={false}
                      onSwipe={() => {}}
                    />
                  )}

                  {/* Active top card */}
                  <SwipeCard
                    key={feed[0].id}
                    profile={feed[0]}
                    isFront={true}
                    onSwipe={handleSwipe}
                  />
                </div>

                {/* Desktop & Mobile Action Buttons */}
                <div className="w-full max-w-xs flex items-center justify-center gap-6 sm:gap-8 mt-4 sm:mt-5">
                  {/* Pass Button */}
                  <button
                    onClick={() => handleSwipe("pass")}
                    title="Pass (Left Arrow)"
                    className="coy-btn w-13 h-13 sm:w-14 sm:h-14 rounded-full bg-white hover:bg-[#F6F4FA] flex items-center justify-center text-[#15121D] shadow-[4px_4px_0px_#15121D] active:scale-95 transition-transform"
                  >
                    <X className="w-6 h-6 sm:w-7 sm:h-7 stroke-[3]" />
                  </button>

                  {/* Like Button */}
                  <button
                    onClick={() => handleSwipe("like")}
                    title="Like (Right Arrow)"
                    className="coy-btn w-15 h-15 sm:w-16 sm:h-16 rounded-full bg-[#FF3D81] hover:bg-[#D81E63] flex items-center justify-center text-white shadow-[4px_4px_0px_#15121D] active:scale-95 transition-transform"
                  >
                    <Heart className="w-7 h-7 sm:w-8 sm:h-8 fill-white stroke-white stroke-[1.5]" />
                  </button>
                </div>
              </>
            )}
          </div>
        ) : currentTab === "matches" ? (
          <MatchesView
            matches={matches}
            onOpenMatch={(profile) => setMatchedProfile(profile)}
            onGoDiscover={() => setCurrentTab("discover")}
          />
        ) : currentTab === "home" ? (
          <HomeView onGoDiscover={() => setCurrentTab("discover")} />
        ) : (
          <ProfileView />
        )}
      </main>

      {/* Match Celebration Modal */}
      <MatchModal
        matchedProfile={matchedProfile}
        onClose={() => setMatchedProfile(null)}
      />

      {/* Bottom Navigation */}
      <BottomNav
        currentTab={currentTab}
        onChangeTab={setCurrentTab}
        matchesCount={matches.length}
      />
    </div>
  );
}
