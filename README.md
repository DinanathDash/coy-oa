# Coy — SDE Intern Assignment

A standalone implementation of the **Discover** tab for [Coy](https://getcoy.com), built with Next.js 16 (App Router), TypeScript, Tailwind CSS, Framer Motion, and a lightweight JSON database.

---

## Part A: Product Analysis & Feature Suggestions

### Feature 1: Anonymous Context Hints / Clue Prompts
* **Problem:** Cold notifications saying *"Someone who has your number added you as their crush on Coy"* can cause hesitation or decision paralysis if the recipient has many contacts and no idea which circle of their life this came from.
* **Proposal:** When adding a crush, the sender can select **one predefined anonymous tag** from a curated list (e.g., *"Met in college"*, *"Colleague/Ex-colleague"*, *"Gym buddy"*, *"Shared friend circle"*, *"Met at an event"*).
* **Why it's Required & Privacy Safeguards:**
  * Drastically improves recipient activation and viral conversion without de-anonymizing the sender.
  * Free-form text is strictly forbidden to prevent harassment or identity leakage; only standardized system tags are allowed.

### Feature 2: Verified Campus / Closed Circles Double-Blind Matching
* **Problem:** Requiring a phone number works well for close friends, but misses mutual crushes between campus peers, batchmates, or alumni who only know each other by face, name, or Instagram handle.
* **Proposal:** Closed double-blind discovery pools gated by domain verification (e.g. `@campus.edu` or organization email). Users opt into their college batch and swipe on discovery cards.
* **Why it's Required:**
  * Bridges Coy's core phone-number product into a swipe-based discovery feature while maintaining double-blind privacy (pass data is instantly discarded; you only ever learn about mutual likes).

---

## Part B: Discover Tab Implementation

### 1. Tech Stack
* **Frontend:** Next.js 16 (App Router), TypeScript, Tailwind CSS v4, Lucide React, Framer Motion (for physics-based swipe gestures, rotation, and stamp animations).
* **Backend:** Next.js Route Handlers (`GET /feed`, `POST /swipe`, `GET /matches`, `POST /api/reset`).
* **Database:** `data/db.json` — zero-dependency, human-readable JSON storage persisting across reloads.
* **Design System:** Extracted directly from live `getcoy.com` and `app.getcoy.com`:
  * Typography: `'Bricolage Grotesque'`
  * Neobrutalist border: `2px solid #15121D`
  * Hard offset drop shadow: `3px 3px 0 #15121D` (`var(--pop)`)
  * Colors: Coy Pink (`#FF3D81`), Dark Ink (`#15121D`), Pastels (`#FFE4EF`, `#E7E0FF`, `#FFE1CF`, `#CBF4E0`, `#D7ECFF`), WhatsApp Green (`#25D366`).
  * Official wordmark and favicon SVGs from Coy.

### 2. Seed Data
* 30 mock profiles in `data/db.json` with portraits, names, ages, short bios, colleges/cities, and interest tags.
* 8 profiles pre-seeded with `has_liked_user: true` (e.g. Ananya Sharma, Maya Sen, Kabir Verma, Rhea Kapoor) to trigger real-time mutual matches during demos.
* Coy's core privacy rule is strictly enforced: `has_liked_user` is stripped by `getFeed()` and is never exposed to the client until a mutual match occurs.

### 3. API Endpoints
| Method | Route | Description |
| :--- | :--- | :--- |
| `GET` | `/feed` & `/api/feed` | Returns unswiped profiles (strips `has_liked_user`) |
| `POST` | `/swipe` & `/api/swipe` | Records a like or pass; returns `{ isMatch: boolean, matchedProfile? }` |
| `GET` | `/api/matches` | Returns all mutual matches |
| `POST` | `/api/reset` | Resets swipes and matches for fresh demo testing |

### 4. Running Locally

```bash
# 1. Install dependencies
npm install

# 2. Run the development server
npm run dev

# 3. Open in browser
# http://localhost:3000
```

### 5. Interactive Features
* **Mobile Drag Gestures:** Drag cards left (pass) or right (like) with dynamic rotation and stamp opacity (`LIKE ❤️` / `PASS ✖️`).
* **Desktop Buttons & Keyboard Shortcuts:** Clickable like/pass buttons, plus `ArrowLeft` (pass) and `ArrowRight` (like).
* **"It's a Match!" Celebration Screen:** Featuring Coy's signature overlapping avatar Venn diagram and direct WhatsApp action.
* **Matches Tab:** Displays all mutual matches with instant WhatsApp connect CTA.
* **Demo Reset:** One-click "Reset Demo" button in the top navbar and on the empty feed card.
