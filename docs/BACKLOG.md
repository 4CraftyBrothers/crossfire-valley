# Backlog

Ordered. Each item is written so a fresh session (any model) can pick it up
cold: read MASTER_PLAN.md §1–3 and the item, run `npm test` and
`E2E_BROWSER=msedge npm run e2e` (Windows) before and after, keep the
engine pure, update the unit guide when data changes, run the balance
report before shipping missions. Mark items `[x]` with the PR number when
merged. Conventions: branch per item, PR to `main`, merge when CI (test,
e2e, apk) is green.

Status legend: `[ ]` todo · `[~]` in progress · `[x]` done · `[?]` needs James

## Book I polish (ship-quality single player)

- [x] B0 Tutorial for mission 2 (factories), Next-unit button, "Done" order — PR #15, `feat/done-and-unlock` carries the Done rename (unmerged; see B7).
- [x] **B1 Guided hints for missions 3–6.** (PR #18) Add `tutorial` factories in `src/campaign/tutorial.ts` for Hold the Line (bazooka in forest, healing on buildings, "hold out" objective), Thunder Ridge (artillery can't move-and-fire; min range), Recon in Force (recon speed, capture race objective), Skyfall (anti-air vs helicopter, artillery can't hit air). 3–4 steps each, fact-driven, per-mission done flags already exist. Settings "Replay tutorial" text → "Missions 1–6".
- [x] **B2 End Turn confirmation** (PR #19) when units can still act: a small confirm sheet ("3 units haven't moved — end turn anyway?"), settings toggle `confirmEndTurn` default on, never shown during the tutorial's explicit End Turn step. e2e: the whole-game test must click through it.
- [x] **B3 Enemy threat range.** (PR #20) Tapping an enemy unit (idle mode) overlays the tiles it can move to (dim red) and attack (red edge) next turn — reuse `threatAt` logic in a pure `src/engine/threat.ts` (move reach + attack range, respecting indirect rules). Tap again or tap elsewhere to clear.
- [x] **B4 Attack forecast in the action bar.** (PR #21) When in targeting mode and a target is tapped/hovered, show "−6 HP · counter −2 HP" in the bar/info strip before committing; on desktop also in the unit panel (exists). One-tap attack: from `selected`, tapping a reachable enemy moves to the best adjacent reachable tile (highest cover, then closest) and opens targeting with that target preselected.
- [x] **B5 Campaign map screen.** *Map, node states, list toggle, difficulty picker and hard badges (PR #22); dialogue for all 24 missions in `src/campaign/story.ts` with initials portraits (PR #23). Real portraits come with B8.* Replace the list with a scrolling illustrated map per Book (`src/ui/campaignMap.ts`, canvas or SVG), nodes on a path, states locked/next/done with stars, act labels as regions, tap → briefing card (portrait placeholder, dialogue lines from `Mission.story?: {before: string[], after: string[]}`, objective, difficulty picker, Start). Keep the list reachable (long-press title) and keep e2e's `#campaign-list` assertions by rendering the list in a hidden panel or updating the tests. Difficulty picker: `Mission.difficulty` becomes the default; chosen difficulty stored with the save; medals ×1.0 easy / ×1.0 normal / +1 star cap on hard (design: hard can earn a 4th "hard" badge rather than more stars).
- [x] **B6 Boot Camp mode.** (PR #24; lesson 8, transports and sea, waits for Book II) Main-menu entry; `src/campaign/bootcamp.ts` with 7 lessons (8th after Book II): tiny 7×5–9×7 maps, each a Tutorial with 3–5 steps and a win condition; completion medal; first-launch nudge ("New here? Boot Camp is 10 minutes."). Lessons: move & attack; terrain & counter-fire; capture & income; build; direct vs indirect; air & anti-air; fog & ambush.
- [x] **B7 Monetization scaffold.** (PR #25; store goes live by following `docs/MONETIZATION.md`, which needs James) `src/ui/entitlements.ts`: `isUnlocked()`, `setDevUnlock()`, RevenueCat via `@revenuecat/purchases-capacitor` (keys in `capacitor.config.ts`/env, empty = not configured → unlock screen shows "not available yet"). Gate: campaign nodes beyond Act I, skirmish maps other than Crossfire Valley, editor "Play/Share". Lock badges; `#screen-unlock` with price from the store, features list, Buy, Restore. Settings: Restore purchases; dev toggle only in `import.meta.env.DEV`. Local 2P stays free. Docs: STORE_LISTING gains the IAP product ids (`crossfire_unlock`). Needs James for store products; the code path must fail soft.
- [ ] **B8 Art overhaul** — blocked on mockup approval (`[?]`). Register per MASTER_PLAN §4. Work from `scratch/ref` sheets for silhouette/shading only. Order: terrain (incl. shore/cliff edge autotiling by neighbours), buildings, 8 units ×2 teams, facing left/right by mirroring, idle bob, then new units per Book. Keep `TILE`, `render()`, overlays; sprites cached in offscreen canvases keyed by (unit, team, facing). e2e + store screenshots regenerate after.
- [x] B9 Hotseat polish for iPad pass-and-play (PR #26: hand-off screen + setting; the orientation lock is split out below): "pass the device" full-screen interstitial with the next player's colour and a Ready button (hides the board under fog); orientation-lock toggle in settings.
- [ ] B9b Orientation-lock setting. Needs the native `@capacitor/screen-orientation` plugin (new native code, so run `ios.yml` by hand after adding it).
- [x] B10 Sound pass (PR #27): a short synth stinger per unit type on select/attack, victory/defeat jingles, optional ambient loop; volume slider.
- [x] B11 Accessibility (PR #28; team shapes rather than stripes, since shapes don't depend on colour at all): colour-blind team patterns (stripes on blue units), larger text option, reduce-motion toggle.

## Book II — Skies and Seas (engine 1–6 + content)

- [x] E1 Unit definition upgrade (domain, modifiers as data) — `docs/ENGINE_DATA_MODEL.md`, `src/engine/modifiers.test.ts`. Transport/cloak/tracking/jamming/linchpin/constructor/extractor fields land with E3/E5/E7.
- [x] E2 Terrain upgrade + shore/shallows/bridge/volcano/refinery tiles, editor palette, guide rows, placeholder tile art — `src/engine/terrain.test.ts`. Shore-adjacency validation waits for E3 (needs a transport to matter).
- [x] E3 Transports (PR #29): Skylift (air, 1 foot) and Barge (sea, 2 ground; meets land on shore tiles), Board/Unload orders, Airbase/Port build sites standing in for Air/Sea Control, basic AI ferrying. The AI never builds transports yet (E4).
- [x] E4 Naval domain (PR #30): Cutter (captures oil rigs `O`), Frigate (anti-sub, anti-air), Destroyer and Cruiser (massive hull; Cruiser 3–5 range), Submarine (submerged); ships capture only at sea; AI strike-position fields for ships, port/airbase build choices, ferries for stranded units. Strait tile not done.
- [x] E5 Cloaking / Tracking / Jamming (PR #31): Stealth Tank and cloaked Submarine, hidden with or without fog until an enemy is adjacent or jamming covers them; double damage striking from hiding; infantry/bazooka track (attack a cloaked unit they bump into); `jamming` radius mod (no unit uses it until the Book III Jammer); per-game `roster` so Book I missions only build Book I units.
- [x] E6 Oil refinery tiers + Control cost discounts (PR #32): refineries upgrade twice ($6000 → $3500/turn, $9000 → $5000/turn) and keep their tier when captured; each owned Airbase / Port takes 5% off air / sea units (max 20%); the AI upgrades with spare money (not on easy).
- [x] C2a Book II roster completed (PR #33): Rocket Truck, Fighter, Bomber, Turret; 20×20 damage table; AI builds fighters/bombers at airbases and rocket trucks against navies/air (roster-aware).
- [x] C2 Book II campaign: 12 missions + bonus in three acts (PRs #34–#36), with hints, dialogue, and balance-report runs. Still open under C2: new coastal skirmish maps, Boot Camp lesson 8 (transports and sea).
- [x] C2 remainder (PR #37): coastal skirmish maps Sapphire Sound and Pearl Bay (mirror-symmetric), Boot Camp lesson 8 (transports and sea). 12 missions + bonus, paced per MASTER_PLAN §1; new skirmish maps with coasts; guide entries; balance report; Boot Camp lesson 8.

## Book III — Ash and Ore

- [x] E7 Blitz mode (PR #38): Foundry (builds beside itself, mines $1500/turn on ore `o`, linchpin: losing all of them loses), ore deposits, AI mines then builds and guards its Foundry ×3. Blitz maps come with C3.
- [x] E8 Specialists (PR #39): Strider, Rail Tank, Magpie, Jammer, Barricade; ash (hazard), ridge (high ground), canyon (no indirect fire). Original list: Strider (Stun, mountains), Rail Tank (Piercing), Magpie (Scavenge), Barricade, Turret; volcanoes (Hazard), high ground, canyons.
- [x] C3 Book III, *Ash and Ore* (PR #41): 12 missions + bonus in three acts, commanding Blue against the renegade Marshal Draeg; Blitz skirmish maps Ash Basin and Slag Fields.

## Book IV — The Third Flag

- [x] C4 Book IV, *The Third Flag* (PR #42): 12 missions + bonus in three acts, Red and Blue against the Violet Compact; hard by default, every mode; Iron medal for beating every mission of a Book on Hard.

## Release

- [x] R0 Android APK on every merge (release `android-latest`) — PR #5/#8.
- [ ] R1 Play: keystore via `android-release.yml make_keystore`, secrets, `v0.4.0` tag, internal test track. Needs James (Play account).
- [ ] R2 iOS: Apple Developer enrollment → four secrets → `ios-release.yml` → TestFlight. Needs James.
- [ ] R3 Store listings from `docs/STORE_LISTING.md`; regenerate screenshots after art.
- [ ] R4 Privacy: keep `public/privacy.html` true (RevenueCat adds a purchase-processor note when B7 lands).

## Later / ideas parking lot

- Online async PvP with accounts (docs/PVP_ROADMAP.md) — only if players ask.
- Unit veterancy (Days of Ruin) as a Book III option.
- Daily skirmish with a seeded map; leaderboard of days-to-win.
- Cloud save via the platform (iCloud/Play Games) once accounts exist.
