# Crossfire Valley

A turn-based strategy web game in the spirit of the flash-era classic
*Battalion: Nemesis* (and its ancestor, Advance Wars): red vs. blue armies
on a tile map, rock-paper-scissors units, capturable cities and factories,
and an income war that decides the battle.

**Current state: a 24-mission campaign in three acts, skirmish on five maps
with three AI difficulties, local two-player, play-by-link online, a map
editor, and native Android/iOS builds.** The campaign opens with a guided
tutorial and introduces one unit or idea per mission — bazookas in a
defensive stand, recon in a land grab, artillery, air, fog, heavy armor,
bridges — through a fog-of-war finale and an Act II counteroffensive into
Blue territory. Missions carry objectives beyond "kill everything" (hold
out until day N, hold N buildings), award up to three stars, and save
progress locally. Games autosave; the main menu offers Continue.

Play-by-link needs no account or server: finish your turn, send the
generated link over any messenger, and your opponent watches your moves
replay before taking theirs.

## Play locally

```bash
npm install
npm run dev        # dev server
```

## Deploying

Pushes trigger `.github/workflows/deploy.yml`, which tests, builds, and
publishes `dist/` to GitHub Pages. One-time setup: in the repo, go to
**Settings → Pages** and set **Source: GitHub Actions**. Note that Pages on
a private repository requires a paid GitHub plan — make the repo public or
upgrade. Once enabled, the game lives at
`https://<owner>.github.io/<repo>/` and PvP links become shareable anywhere.

## How to play

- Click one of your units to see its movement range, click a tile to move,
  then pick an action: **Attack**, **Capture** (foot units on buildings),
  or **Wait**.
- Every building you own — cities, factories, and your HQ — pays
  **$1000/turn**. Factories build new units (click an empty one you own).
- Artillery outranges everything (range 2-3) but can't move and fire in the
  same turn, and can't defend itself up close.
- **Helicopters** ignore terrain entirely — they cross mountains and water
  and fly over enemy lines — but get no defensive cover and are shredded
  by **Anti-Air** (which also mows down infantry). Artillery cannot target
  aircraft at all.
- Under fog, ground units in **forests are invisible** even on lit tiles
  until an enemy moves adjacent — and marching through a hidden enemy
  springs an **ambush**: your unit stops short and loses its action.
- Units heal +2 HP/turn standing on friendly buildings. Terrain matters:
  forests and cities add defense, mountains are foot-only (infantry and
  bazooka — vehicles can't climb them), roads are fast.
- **Win** by capturing the enemy HQ or destroying every enemy unit.
- **Undo** rewinds any move before you end your turn (disabled under fog,
  where it would leak scouting information).
- Three AI difficulties in the mode picker: Easy misjudges and skips the
  big guns, Hard focus-fires wounded units and counter-builds your army.
- Synthesized retro sound effects (WebAudio, no assets) — mute with 🔊.
- **Fog of war** (optional, top-bar toggle, all modes): you only see within
  your units' sight — recon sees far, foot units see further from
  mountains, owned buildings watch their surroundings. You can't attack
  what your side can't see, but any allied unit can spot for artillery.

## Android app

The same build ships as a native Android app via [Capacitor](https://capacitorjs.com/)
(`capacitor.config.ts`, `android/`). Nothing is duplicated: `npm run build`
produces `dist/`, and `cap sync` copies it into the Android project.

**No Android SDK needed to get an APK.** `.github/workflows/android.yml`
builds a debug APK on every push to `main` and every pull request; download
it from the workflow run's **Artifacts** (`crossfire-valley-debug-apk`) and
sideload it onto a phone (allow "install from unknown sources").

To build locally you need a JDK 21 and Android Studio:

```bash
npm run android:sync   # build web, copy into android/
npm run android:open   # ...and open the project in Android Studio
```

Native touches live in `src/native.ts` (haptics, status bar, hardware back
button) and no-op in the browser. Launcher icons and the splash are
generated from `assets/logo.png` with `npx @capacitor/assets generate --android`.

**Play Store release.** `.github/workflows/android-release.yml` builds a
signed `.aab` (for Play) and `.apk` on any `v*` tag. It signs with a
keystore held in repository secrets; the workflow file explains the one-time
setup, including generating the keystore in CI so no JDK is needed locally.
Uploading to Play needs a Google Play developer account.

## iOS app

`ios/` is the matching Capacitor project (Swift Package Manager, no
CocoaPods). **No Mac is needed:** GitHub's macOS runners do the Apple part.

- `.github/workflows/ios.yml` (manual) compiles a simulator build to prove
  the project builds.
- `.github/workflows/ios-release.yml` (manual, or a `v*` tag) makes a signed
  build and uploads it to **TestFlight** using Apple's cloud-managed signing
  and an App Store Connect API key — no certificates to store. The one-time
  setup is in the comment at the top of that file. It needs an Apple
  Developer membership.

If you do have a Mac: `npm run build && npx cap sync ios && npx cap open ios`.

## Layouts

The game screen is one CSS grid rearranged per device: stacked on a
portrait phone, board-left with a side column on a landscape phone
(height ≤ 520px), and HUD / sidebar / bottom bar on tablets and desktops
(≥ 900px wide). All orientations are enabled on both platforms; Android
ignores the system font-size setting so the HUD can't overflow.

## Install as an app (PWA)

Once deployed over HTTPS, the game is installable: "Add to Home Screen"
on mobile (Share menu on iOS Safari) or the install icon in desktop
Chrome's address bar. A service worker caches the whole game on first
visit, so it launches instantly and **plays fully offline** — campaign,
vs-computer, hotseat, and the editor all work without a connection; only
opening a new PvP/map link needs one. Updates arrive automatically on
the next online visit. To invalidate the cache manually, bump `CACHE`
in `public/sw.js`.

## Commands

```bash
npm run dev        # dev server with HMR
npm test           # engine unit tests (vitest)
npm run e2e        # browser end-to-end tests (Playwright; E2E_BROWSER=msedge on Windows)
npm run build      # typecheck + production build to dist/
npm run preview    # serve the production build
```

## Architecture

- `src/engine/` — pure, deterministic rules engine. `applyCommand(state,
  command) -> { state, events }` never mutates its input; the UI is the
  only thing that talks to the DOM. This split keeps the engine unit-testable
  and leaves the door open for AI opponents, replays, undo, and server-side
  move validation (async multiplayer) without a rewrite.
- `src/ui/editor.ts` — the map editor: paint terrain (drag supported),
  set building owners, place units, and validate live. Maps travel as
  `#map=` links (same deflate+base64url scheme as PvP links) that load
  into both the game and the editor for remixing; the working map
  autosaves to localStorage. Custom maps work in every mode, including
  online PvP.
- `src/campaign/` — missions as pure data: each is a `MapDef` plus
  briefing text and a fog flag, so new missions are ~60 lines of data and
  zero engine changes. Asymmetric starting funds shape the difficulty.
- `src/ai/` — computer opponent. `nextAiCommand(state)` is pure and
  synchronous: it scores every legal (unit, destination, action) triple in
  rough funds value — damage traded, captures, advance-toward-objective via
  Dijkstra distance fields — plays the best one, then builds, then ends the
  turn. The UI calls it in a paced loop so the computer's turn is watchable.
- `src/ui/` — canvas renderer (`renderer.ts`) and input state machine +
  DOM HUD (`controller.ts`).
- `src/engine/serialize.ts` — async PvP links. A turn is encoded as
  `{turn-start state, command log}`, deflate-compressed and base64url'd
  into the URL hash (~800 bytes). The recipient replays the commands
  through the same deterministic engine, which both animates the
  opponent's turn and reproduces the exact resulting state — determinism
  is the sync protocol, so the two devices can never disagree.
- `src/maps/` — map definitions as data (terrain grid string + property and
  unit placements).

## Roadmap

- [x] Movement, combat, capture, economy, hotseat play
- [x] AI opponent (skirmish vs. computer)
- [x] Async online PvP (play by link)
- [x] Fog of war
- [x] GitHub Pages deployment (workflow; enable Pages in repo settings)
- [x] Campaign (6 missions with unlock progression)
- [x] Air units (helicopter, anti-air), forest ambushes under fog
- [x] Installable PWA with full offline play
- [x] Map editor with shareable map links
- [x] Phone-first app shell: menus, pan/zoom board, save/resume, interactive tutorial
- [x] Landscape-phone and tablet layouts
- [x] Android app (Capacitor) with CI-built APK and Play release lane
- [x] iOS project with CI simulator build and TestFlight lane
- [x] Mission objectives (survive / hold buildings), per-mission difficulty, medals
- [x] Act II: 18 missions; skirmish map pack
- [ ] First real-device play-through and balance pass
- [ ] Store submission (needs developer accounts)
- [ ] Art refresh
