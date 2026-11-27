<div align="center">

<img src="./public/coy-wordmark.svg" alt="Coy Wordmark" width="160" />

# Coy SDE Intern Assignment — "Discover" Tab

*A standalone, mobile-first swipe discovery experience designed and built for [Coy](https://getcoy.com) (`app.getcoy.com`).*

[![Next.js](https://img.shields.io/badge/Next.js-16.4-black?logo=next.js)](https://nextjs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.x-blue?logo=typescript)](https://www.typescriptlang.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-v4-38bdf8?logo=tailwindcss)](https://tailwindcss.com/)
[![Framer Motion](https://img.shields.io/badge/Framer_Motion-14.x-f43f5e?logo=framer)](https://www.framer.com/motion/)
[![Tests](https://img.shields.io/badge/Tests-25%20Passing-10b981)](./test/suite.ts)
[![License](https://img.shields.io/badge/License-MIT-purple.svg)](./LICENSE)

</div>

---

## 📖 Table of Contents
1. [Overview & Assignment Objective](#-overview--assignment-objective)
2. [Part A: Product Teardown & 2 Core Feature Suggestions](#-part-a-product-teardown--2-core-feature-suggestions)
3. [Part B: "Discover" Tab Architecture](#-part-b-discover-tab-architecture)
4. [Design System & Neobrutalist Language](#-design-system--neobrutalist-language)
5. [Backend API Reference & Privacy Safeguards](#-backend-api-reference--privacy-safeguards)
6. [Data Persistence & Concurrency Safety](#-data-persistence--concurrency-safety)
7. [Automated Testing & Memory Audit](#-automated-testing--memory-audit)
8. [Project Structure](#-project-structure)
9. [Getting Started Locally](#-getting-started-locally)

---

## 🎯 Overview & Assignment Objective

This repository contains the complete submission for the **Coy SDE Intern Assignment**.

The project is divided into two parts:
* **Part A:** In-depth product audit of the live [Coy App](https://app.getcoy.com) (phone OTP login, crush addition, email verification, invite link viral loops, and the extra slots monetisation flow) and proposing **two high-impact core features** backed by privacy edge-case analysis.
* **Part B:** Building a fully functional, mobile-first **"Discover"** swipe experience (similar to Bumble/Tinder) alongside Coy's existing tabs as a standalone Next.js application, featuring drag physics, double-blind matching, persistent JSON storage, and Coy's authentic neobrutalist design language.

---

## 💡 Part A: Product Teardown & 2 Core Feature Suggestions

### Feature 1: Anonymous Context Hints / Clue Prompts

#### 1. The Problem Observed
In Coy's current flow, when a user adds a crush, the recipient receives an SMS/WhatsApp notification:
> *"Heads up: Someone who has your number added you as their crush on Coy. They won't know you saw this unless you add them too. getcoy.com/n"*

While double-blind anonymity prevents social embarrassment, this message can induce **recipient paralysis**. If a recipient has hundreds of contacts stored in their phone (acquaintances, colleagues, college peers, gym friends), they often have no clue where to start, leading to drop-offs before installing or adding their crushes back.

#### 2. The Feature Proposal
When a user adds a crush, the app allows them to optionally attach **one structured context hint** from a curated system list:
* 🎓 *"Met in college / university"*
* 💼 *"Colleague / Workplace"*
* 🏋️ *"Gym / Fitness buddy"*
* ☕ *"Frequent coffee shop / Shared third-place"*
* 👥 *"Mutual friend circle"*
* ✈️ *"Met during a trip / event"*

The notification then reads:
> *"Heads up: Someone who has your number added you as their crush on Coy (Hint: Met in college). They won't know you saw this unless you add them too."*

#### 3. Privacy Safeguards & Edge Cases
* **Zero Free-Form Text:** Free-text hints are strictly disallowed to prevent cyber-bullying, harassment, or accidental de-anonymization (e.g. *"I sat next to you in Tuesday's 3pm lecture"*).
* **High Entropy Threshold:** If the sender and recipient only share a very small, specific overlap, users can choose "No hint" to maintain total privacy.
* **Why it's Required:** It provides the exact nudge of curiosity needed to activate recipients without ever sacrificing the sender's identity.

---

### Feature 2: Verified Campus & Workplace Closed Circles (Domain-Gated Double-Blind Discovery)

#### 1. The Problem Observed
Coy's current double-blind model requires **knowing the crush's phone number or email**. However, a large percentage of college students and young professionals harbor crushes on people they see regularly (in their batch, campus library, cafeteria, or company Slack) but **do not yet have their phone number**. Asking for their number prematurely destroys the safety of double-blind anonymity.

#### 2. The Feature Proposal
Introduce **"Coy Circles"** — closed, domain-verified matching pools:
* Users verify their academic or workplace email (e.g., `@iitb.ac.in`, `@stanford.edu`, `@company.com`).
* Users inside that circle gain access to a localized **Discover** tab containing students or colleagues from their campus batch.
* Swiping right records a secret vote; a mutual match only reveals identity when both individuals like each other.

#### 3. Privacy Safeguards & Edge Cases
* **Opt-In Profile Visibility:** Only users who explicitly toggle on their circle profile appear in the discovery deck.
* **Double-Blind Feed:** Swiping left permanently discards the card; no one can ever discover who passed or who liked them unless the match is mutual.
* **Why it's Required:** It bridges Coy from an "address-book only" tool into an expansive discovery network, serving as the organic bridge to the **Discover Tab** built in Part B.

---

## 🛠️ Part B: "Discover" Tab Architecture

The standalone application is built mobile-first with a desktop-responsive frame, mirroring Coy's exact visual hierarchy and production stack.

```
┌────────────────────────────────────────────────────────────────────────┐
│                          Next.js 16 (App Router)                       │
├───────────────────────────────────┬────────────────────────────────────┤
│ Client Components (React 19)      │ Route Handlers (Server)            │
│ • SwipeCard (Framer Motion drag)  │ • GET  /feed & /api/feed           │
│ • MatchModal (Venn celebration)   │ • POST /swipe & /api/swipe         │
│ • MatchesView (Mutual connection) │ • GET  /matches & /api/matches     │
│ • BottomNav (Tab coordinator)     │ • POST /api/reset (Demo reset)     │
├───────────────────────────────────┴────────────────────────────────────┤
│ Database Access Layer (src/lib/db.ts)                                  │
│ • Atomic file writes (temp file + fs.renameSync)                       │
│ • data/db.json (30 profiles, 8 pre-liked, persistent swipes & matches) │
└────────────────────────────────────────────────────────────────────────┘
```

### Key Technical Choices
* **Framework:** Latest **Next.js 16 (App Router)** with React 19 and Turbopack.
* **Language:** TypeScript with strict type definitions for all entities (`Profile`, `PublicProfile`, `SwipeRecord`, `MatchRecord`).
* **Styling:** Tailwind CSS v4 using inline utility classes and custom neobrutalist helpers.
* **Gestures & Animations:** `framer-motion` powering physics-based drag cards, dynamic tilt rotation, stamp opacities, and spring-animated modal overlays.
* **Icons:** `lucide-react` for clean, scalable vector iconography.
* **Official Branding:** Integrated official `coy-wordmark.svg` and `favicon.svg` directly from Coy.

---

## 🎨 Design System & Neobrutalist Language

Scraped and verified directly from `https://getcoy.com/styles.css` and `https://app.getcoy.com`:

### 1. Typography
* Primary display & body typeface: `'Bricolage Grotesque'`, `sans-serif` (loaded via Google Fonts).
* Headings: Extra-bold/black weight (`font-black`), tight tracking (`tracking-tight`), high visual punch.

### 2. Neobrutalist Geometry & Shadows
* **Ink Border:** `2px solid #15121D` (`var(--edge)`) on all cards, buttons, badges, and modals.
* **Hard Offset Shadows:** Zero blur, crisp ink shadows:
  * Default Pop: `box-shadow: 3px 3px 0px #15121D;` (`var(--pop)`)
  * Elevated Card: `box-shadow: 4px 4px 0px #15121D;`
  * Modal: `box-shadow: 6px 6px 0px #15121D;`
  * Active / Pressed: `transform: translate(2px, 2px); box-shadow: 1px 1px 0px #15121D;`
* **Radii:** `rounded-[20px]` to `rounded-[24px]` on cards; `rounded-full` for CTA pills.

### 3. Exact Color Palette
| Token | Hex Code | Role in Application |
| :--- | :--- | :--- |
| `--pink` | `#FF3D81` | Primary brand accent, Like button, badges |
| `--pink-strong` | `#D81E63` | Hover / active pressed state for buttons |
| `--pink-soft` | `#FFE4EF` | Active tab background, soft card fill |
| `--text` | `#15121D` | Deep ink black for text, borders, and shadows |
| `--soft` | `#F6F4FA` | App canvas background |
| `--lilac` | `#E7E0FF` | Pastel card background (Home banner, Matches header) |
| `--peach` | `#FFE1CF` | Pastel chip / Venn diagram "You" circle |
| `--sky` | `#D7ECFF` | Venn diagram "Crush" circle |
| `--mint` | `#CBF4E0` | Success banners and chips |
| `--whatsapp` | `#25D366` | "Say hi on WhatsApp" match button |
| `--danger` | `#D92D3A` | Pass action, rejection stamps |

---

## 🔒 Backend API Reference & Privacy Safeguards

The core promise of Coy is: **Never reveal who has liked the user unless it is mutual.**

To enforce this, `src/lib/db.ts` exposes a strict projection via `getFeed()` that completely strips the internal `has_liked_user` boolean before the payload leaves the server.

### Endpoints Specification

#### 1. `GET /feed` & `GET /api/feed`
Returns all mock profiles that the current user has not yet swiped on.
* **Response (200 OK):**
```json
{
  "success": true,
  "count": 30,
  "profiles": [
    {
      "id": "coy_01",
      "name": "Ananya Sharma",
      "age": 22,
      "photo": "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=800&q=80",
      "bio": "Architecture student & iced latte enthusiast.",
      "city_or_college": "IIT Delhi / South Delhi",
      "interests": ["Architecture", "Indie Music", "Film Photography"]
    }
  ]
}
```
*(Notice `has_liked_user` is omitted; clients cannot inspect network traffic to cheat).*

#### 2. `POST /swipe` & `POST /api/swipe`
Records a user's swipe action (`'like'` or `'pass'`).
* **Request Body:**
```json
{
  "profileId": "coy_01",
  "action": "like"
}
```
* **Mutual Match Response (200 OK):**
```json
{
  "success": true,
  "profileId": "coy_01",
  "action": "like",
  "isMatch": true,
  "matchedProfile": {
    "id": "coy_01",
    "name": "Ananya Sharma",
    "age": 22,
    "photo": "https://images.unsplash.com/photo-1534528741775-53994a69daeb?...",
    "bio": "Architecture student & iced latte enthusiast.",
    "city_or_college": "IIT Delhi / South Delhi",
    "interests": ["Architecture", "Indie Music"]
  }
}
```
* **Non-Match Response (200 OK):**
```json
{
  "success": true,
  "profileId": "coy_02",
  "action": "like",
  "isMatch": false,
  "matchedProfile": null
}
```
* **Error Responses:**
  * `400 Bad Request`: Malformed JSON or invalid action (`"action" !== "like" | "pass"`).
  * `404 Not Found`: If `profileId` does not exist in the database.

#### 3. `GET /matches` & `GET /api/matches`
Returns all mutual matches made by the user.
* **Response (200 OK):**
```json
{
  "success": true,
  "count": 1,
  "matches": [
    {
      "id": "coy_01",
      "name": "Ananya Sharma",
      "age": 22,
      "photo": "https://...",
      "city_or_college": "IIT Delhi / South Delhi",
      "interests": ["Architecture", "Indie Music"],
      "matchedAt": "2026-11-27T15:34:35.634Z"
    }
  ]
}
```

#### 4. `POST /api/reset`
Developer utility endpoint that clears all recorded swipes and matches, restoring all 30 profiles back to the unswiped state for testing and demonstrations.

---

## 💾 Data Persistence & Concurrency Safety

Data is stored in [`data/db.json`](file:///Users/dinanathdash/Documents/Projects/coy-oa/data/db.json).

### Atomic File Writes
In multi-request environments, simple `fs.writeFileSync` can result in truncated or corrupted JSON if two requests attempt to write simultaneously.

To prevent this, `src/lib/db.ts` uses an **atomic temp-file swap**:
```ts
function writeDb(data: DatabaseSchema): void {
  const tmpPath = `${DB_PATH}.${Date.now()}.${Math.random().toString(36).slice(2)}.tmp`;
  try {
    fs.writeFileSync(tmpPath, JSON.stringify(data, null, 2), "utf-8");
    fs.renameSync(tmpPath, DB_PATH); // Atomic OS-level filesystem rename
  } catch (err) {
    if (fs.existsSync(tmpPath)) fs.unlinkSync(tmpPath);
    throw err;
  }
}
```
This guarantees zero file corruption, even under rapid concurrent swipes.

---

## 🧪 Automated Testing & Memory Audit

A dedicated test suite is included in [`test/suite.ts`](file:///Users/dinanathdash/Documents/Projects/coy-oa/test/suite.ts), runnable via `npm test`.

### Test Coverage (25 / 25 Passed)
```bash
npm test
```
```
=========================================
   COY DISCOVER TEST SUITE & AUDIT       
=========================================

--- 1. Initial State & Privacy Auditing ---
  ✅ PASS: Initial feed has exactly 30 seeded profiles
  ✅ PASS: Privacy Double-Blind Check: 'has_liked_user' is never exposed in feed

--- 2. Profile Schema Integrity ---
  ✅ PASS: Profile has valid string ID
  ✅ PASS: Profile has valid name
  ✅ PASS: Profile has valid adult age (18+)
  ✅ PASS: Profile has valid secure photo URL
  ✅ PASS: Profile has non-empty interests array
  ✅ PASS: Profile has city/college

--- 3. Matching Engine & Double-Blind Guarantees ---
  ✅ PASS: Swiping LIKE on pre-liked user triggers mutual match
  ✅ PASS: Match response includes matchedProfile data
  ✅ PASS: Swiping LIKE on non-pre-liked user does not trigger match
  ✅ PASS: Non-match response does not include matchedProfile
  ✅ PASS: Swiping PASS on pre-liked user never creates a match

--- 4. Persistence & Uniqueness Guarantees ---
  ✅ PASS: Swiped profiles (coy_01, coy_02, coy_03) are removed from feed
  ✅ PASS: Swiped profiles never reappear in feed
  ✅ PASS: Matches list has exactly 1 mutual match
  ✅ PASS: Matches list contains correct matched profile (Ananya)
  ✅ PASS: Match record has ISO matchedAt timestamp

--- 5. Edge Cases & Error Boundaries ---
  ✅ PASS: Handling non-existent profile ID gracefully returns null
  ✅ PASS: Re-swiping profile updates record safely
  ✅ PASS: Duplicate match does not create duplicate entries in matches list

--- 6. Concurrency & Atomic File Safety Stress Test ---
  ✅ PASS: After 20 concurrent swipes, exactly 7 profiles remain in feed (got 7)

--- 7. Memory Leak & Garbage Collection Profile ---
  Initial Heap: 8.83 MB
  Final Heap:   7.96 MB
  Delta:        -0.88 MB
  ✅ PASS: Memory usage remains bounded and stable across 200 intensive DB reads

--- 8. Reset Mechanism Audit ---
  ✅ PASS: Reset restores full 30 profile feed
  ✅ PASS: Reset completely clears mutual matches list

=========================================
TOTAL TESTS: 25 | PASSED: 25 | FAILED: 0
=========================================
```

---

## 📂 Project Structure

```
coy-oa/
├── data/
│   └── db.json               # 30 Seeded profiles, swipes dict, matches list
├── public/
│   ├── coy-wordmark.svg      # Official Coy SVG wordmark
│   └── favicon.svg           # Official Coy SVG favicon
├── src/
│   ├── app/
│   │   ├── api/
│   │   │   ├── feed/route.ts       # GET /api/feed
│   │   │   ├── swipe/route.ts      # POST /api/swipe
│   │   │   ├── matches/route.ts    # GET /api/matches
│   │   │   └── reset/route.ts      # POST /api/reset
│   │   ├── feed/route.ts           # Direct GET /feed
│   │   ├── swipe/route.ts          # Direct POST /swipe
│   │   ├── matches/route.ts        # Direct GET /matches
│   │   ├── globals.css             # Tailwind v4 & Coy neobrutalist tokens
│   │   ├── icon.svg                # App Router brand favicon
│   │   ├── apple-icon.svg          # iOS home screen icon
│   │   ├── layout.tsx              # Root HTML, viewport & metadata
│   │   └── page.tsx                # Main Discover screen & tab controller
│   ├── components/
│   │   ├── BottomNav.tsx     # Home, Discover, Matches, Profile tabs
│   │   ├── EmptyFeed.tsx     # Neobrutalist empty state card
│   │   ├── HomeView.tsx      # Coy placeholder Home screen
│   │   ├── MatchesView.tsx   # Mutual matches list with WhatsApp CTA
│   │   ├── MatchModal.tsx    # "It's a Match!" celebration modal (Venn diagram)
│   │   ├── Navbar.tsx        # Header with Coy wordmark & Demo Reset
│   │   ├── ProfileView.tsx   # Coy placeholder Profile screen
│   │   └── SwipeCard.tsx     # Framer Motion drag gestures, stamps & info
│   └── lib/
│       └── db.ts             # Database access layer & atomic write engine
├── test/
│   └── suite.ts              # 25-test automated testing suite
├── package.json              # Project dependencies & scripts
├── tsconfig.json             # TypeScript compiler configuration
└── README.md                 # Complete documentation
```

---

## 🚀 Getting Started Locally

### 1. Clone the repository
```bash
git clone https://github.com/DinanathDash/coy-oa.git
cd coy-oa
```

### 2. Install dependencies
```bash
npm install
```

### 3. Run the development server
```bash
npm run dev
```
Open [http://localhost:3000](http://localhost:3000) in your browser.

### 4. Run the automated test suite
```bash
npm test
```

### 5. Interactive Demo Shortcuts
* **Swipe Right (Like):** Drag card right or press `ArrowRight` (→).
* **Swipe Left (Pass):** Drag card left or press `ArrowLeft` (←).
* **Trigger a Match:** Like **Ananya Sharma** (`coy_01`), **Maya Sen** (`coy_03`), or **Kabir Verma** (`coy_04`) to trigger the instant celebration modal!
* **Reset Demo:** Click the **"Reset Demo"** pill in the top navbar at any time to re-seed all 30 profiles.

---

<div align="center">
Built with 💖 for the Coy Team.
</div>
