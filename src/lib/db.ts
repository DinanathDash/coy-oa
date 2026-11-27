import fs from "fs";
import path from "path";

export interface Profile {
  id: string;
  name: string;
  age: number;
  photo: string;
  bio: string;
  city_or_college: string;
  interests: string[];
  has_liked_user?: boolean;
}

export interface PublicProfile {
  id: string;
  name: string;
  age: number;
  photo: string;
  bio: string;
  city_or_college: string;
  interests: string[];
}

export interface SwipeRecord {
  action: "like" | "pass";
  timestamp: string;
}

export interface MatchRecord {
  profileId: string;
  matchedAt: string;
}

export interface DatabaseSchema {
  profiles: Profile[];
  swipes: Record<string, SwipeRecord>;
  matches: MatchRecord[];
}

const DB_PATH = path.join(process.cwd(), "data", "db.json");

function readDb(): DatabaseSchema {
  try {
    const raw = fs.readFileSync(DB_PATH, "utf-8");
    return JSON.parse(raw) as DatabaseSchema;
  } catch (err) {
    console.error("Failed to read database file:", err);
    throw new Error("Could not read database");
  }
}

/**
 * Safely writes database data atomically using a temporary file and rename
 * to prevent half-written files and race conditions under concurrent requests.
 */
function writeDb(data: DatabaseSchema): void {
  const tmpPath = `${DB_PATH}.${Date.now()}.${Math.random().toString(36).slice(2)}.tmp`;
  try {
    fs.writeFileSync(tmpPath, JSON.stringify(data, null, 2), "utf-8");
    fs.renameSync(tmpPath, DB_PATH);
  } catch (err) {
    if (fs.existsSync(tmpPath)) {
      try {
        fs.unlinkSync(tmpPath);
      } catch {
        // ignore cleanup error
      }
    }
    console.error("Failed to write database file:", err);
    throw new Error("Could not write database");
  }
}

/**
 * Returns profiles that the user has not swiped on yet.
 * Strips `has_liked_user` to guarantee Coy's double-blind privacy promise.
 */
export function getFeed(): PublicProfile[] {
  const db = readDb();
  const swipedIds = new Set(Object.keys(db.swipes || {}));

  return (db.profiles || [])
    .filter((p) => !swipedIds.has(p.id))
    .map(({ has_liked_user, ...publicData }) => publicData);
}

/**
 * Records a swipe ('like' or 'pass') and checks for a mutual match.
 * Swipes and matches persist directly in data/db.json.
 */
export function recordSwipe(
  profileId: string,
  action: "like" | "pass"
): { isMatch: boolean; matchedProfile?: PublicProfile } | null {
  const db = readDb();
  const profile = (db.profiles || []).find((p) => p.id === profileId);

  if (!profile) {
    return null;
  }

  if (!db.swipes) db.swipes = {};
  if (!db.matches) db.matches = [];

  // Record the swipe
  db.swipes[profileId] = {
    action,
    timestamp: new Date().toISOString(),
  };

  let isMatch = false;
  let matchedProfile: PublicProfile | undefined;

  // Mutual match triggers only when user likes someone who already liked them
  if (action === "like" && profile.has_liked_user) {
    isMatch = true;
    const exists = db.matches.some((m) => m.profileId === profileId);
    if (!exists) {
      db.matches.push({
        profileId,
        matchedAt: new Date().toISOString(),
      });
    }

    const { has_liked_user, ...pub } = profile;
    matchedProfile = pub;
  }

  writeDb(db);

  return { isMatch, matchedProfile };
}

/**
 * Returns all mutual matches.
 */
export function getMatches(): Array<PublicProfile & { matchedAt: string }> {
  const db = readDb();
  const matchMap = new Map((db.matches || []).map((m) => [m.profileId, m.matchedAt]));

  return (db.profiles || [])
    .filter((p) => matchMap.has(p.id))
    .map(({ has_liked_user, ...pub }) => ({
      ...pub,
      matchedAt: matchMap.get(pub.id)!,
    }));
}

/**
 * Resets swipes and matches for testing / demo evaluation.
 */
export function resetDemo(): void {
  const db = readDb();
  db.swipes = {};
  db.matches = [];
  writeDb(db);
}
