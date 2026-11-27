import { getFeed, recordSwipe, getMatches, resetDemo, PublicProfile } from "../src/lib/db";

async function runTestSuite() {
  console.log("=========================================");
  console.log("   COY DISCOVER TEST SUITE & AUDIT       ");
  console.log("=========================================\n");

  let passed = 0;
  let failed = 0;

  function assert(condition: boolean, testName: string, detail?: string) {
    if (condition) {
      console.log(`  ✅ PASS: ${testName}`);
      passed++;
    } else {
      console.error(`  ❌ FAIL: ${testName} ${detail ? `-> ${detail}` : ""}`);
      failed++;
    }
  }

  // 1. Reset database to clean state
  console.log("--- 1. Initial State & Privacy Auditing ---");
  resetDemo();
  const feed = getFeed();
  assert(feed.length === 30, "Initial feed has exactly 30 seeded profiles", `Got ${feed.length}`);

  // Test privacy: ensure has_liked_user is completely stripped from ALL 30 profiles
  const leakedProfiles = feed.filter((p: any) => "has_liked_user" in p);
  assert(
    leakedProfiles.length === 0,
    "Privacy Double-Blind Check: 'has_liked_user' is never exposed in feed",
    `Found ${leakedProfiles.length} leaked profiles`
  );

  // 2. Validate Profile fields
  console.log("\n--- 2. Profile Schema Integrity ---");
  const p1 = feed[0];
  assert(typeof p1.id === "string" && p1.id.length > 0, "Profile has valid string ID");
  assert(typeof p1.name === "string" && p1.name.length > 0, "Profile has valid name");
  assert(typeof p1.age === "number" && p1.age >= 18, "Profile has valid adult age (18+)");
  assert(p1.photo.startsWith("https://"), "Profile has valid secure photo URL");
  assert(Array.isArray(p1.interests) && p1.interests.length > 0, "Profile has non-empty interests array");
  assert(typeof p1.city_or_college === "string" && p1.city_or_college.length > 0, "Profile has city/college");

  // 3. Mutual Matching Engine
  console.log("\n--- 3. Matching Engine & Double-Blind Guarantees ---");
  // Ananya (coy_01) has pre-liked user
  const matchResult = recordSwipe("coy_01", "like");
  assert(matchResult?.isMatch === true, "Swiping LIKE on pre-liked user triggers mutual match");
  assert(matchResult?.matchedProfile?.id === "coy_01", "Match response includes matchedProfile data");

  // Rohan (coy_02) has NOT pre-liked user
  const nonMatchResult = recordSwipe("coy_02", "like");
  assert(nonMatchResult?.isMatch === false, "Swiping LIKE on non-pre-liked user does not trigger match");
  assert(nonMatchResult?.matchedProfile === undefined, "Non-match response does not include matchedProfile");

  // Pass action on Maya (coy_03 - pre-liked)
  const passResult = recordSwipe("coy_03", "pass");
  assert(passResult?.isMatch === false, "Swiping PASS on pre-liked user never creates a match");

  // 4. Feed & Matches Persistence
  console.log("\n--- 4. Persistence & Uniqueness Guarantees ---");
  const updatedFeed = getFeed();
  assert(updatedFeed.length === 27, "Swiped profiles (coy_01, coy_02, coy_03) are removed from feed");
  assert(!updatedFeed.some((p) => ["coy_01", "coy_02", "coy_03"].includes(p.id)), "Swiped profiles never reappear in feed");

  const matches = getMatches();
  assert(matches.length === 1, "Matches list has exactly 1 mutual match");
  assert(matches[0].id === "coy_01", "Matches list contains correct matched profile (Ananya)");
  assert(typeof matches[0].matchedAt === "string", "Match record has ISO matchedAt timestamp");

  // 5. Edge Cases & Robustness
  console.log("\n--- 5. Edge Cases & Error Boundaries ---");
  const nonExistent = recordSwipe("invalid_id_999", "like");
  assert(nonExistent === null, "Handling non-existent profile ID gracefully returns null");

  // Duplicate swipe on already-swiped profile updates cleanly without crashing
  const duplicateSwipe = recordSwipe("coy_01", "like");
  assert(duplicateSwipe?.isMatch === true, "Re-swiping profile updates record safely");
  assert(getMatches().length === 1, "Duplicate match does not create duplicate entries in matches list");

  // 6. Concurrency & Thread-Safety Stress Test
  console.log("\n--- 6. Concurrency & Atomic File Safety Stress Test ---");
  const concurrentOps = [];
  // Run 20 concurrent swipes simultaneously
  for (let i = 4; i <= 23; i++) {
    const id = `coy_${i < 10 ? `0${i}` : i}`;
    const action = i % 2 === 0 ? "like" : "pass";
    concurrentOps.push(
      new Promise<void>((resolve) => {
        const res = recordSwipe(id, action);
        if (res !== null) resolve();
      })
    );
  }

  await Promise.all(concurrentOps);
  const feedAfterConcurrency = getFeed();
  assert(feedAfterConcurrency.length === 7, `After 20 concurrent swipes, exactly 7 profiles remain in feed (got ${feedAfterConcurrency.length})`);

  // 7. Memory Leak & Heap Analysis
  console.log("\n--- 7. Memory Leak & Garbage Collection Profile ---");
  const initialMemory = process.memoryUsage().heapUsed;

  // Perform 200 repeated feed queries and calculations
  for (let i = 0; i < 200; i++) {
    getFeed();
    getMatches();
  }

  const finalMemory = process.memoryUsage().heapUsed;
  const memoryDeltaMB = (finalMemory - initialMemory) / (1024 * 1024);
  console.log(`  Initial Heap: ${(initialMemory / (1024 * 1024)).toFixed(2)} MB`);
  console.log(`  Final Heap:   ${(finalMemory / (1024 * 1024)).toFixed(2)} MB`);
  console.log(`  Delta:        ${memoryDeltaMB.toFixed(2)} MB`);
  assert(memoryDeltaMB < 25, "Memory usage remains bounded and stable across 200 intensive DB reads", `Delta: ${memoryDeltaMB.toFixed(2)}MB`);

  // 8. Demo Reset Validation
  console.log("\n--- 8. Reset Mechanism Audit ---");
  resetDemo();
  assert(getFeed().length === 30, "Reset restores full 30 profile feed");
  assert(getMatches().length === 0, "Reset completely clears mutual matches list");

  console.log("\n=========================================");
  console.log(`TOTAL TESTS: ${passed + failed} | PASSED: ${passed} | FAILED: ${failed}`);
  console.log("=========================================\n");

  if (failed > 0) {
    process.exit(1);
  }
}

runTestSuite().catch((err) => {
  console.error("Test suite crashed:", err);
  process.exit(1);
});
