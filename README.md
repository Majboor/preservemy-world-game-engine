# ✈️ Myworld Flight — a browser flight game over real 3D reconstructions

<p align="center">
  <a href="https://game.preservemy.world/"><img alt="Play the live demo" src="https://img.shields.io/badge/▶_Play-game.preservemy.world-0b7?style=for-the-badge"></a>
</p>

<p align="center">
  <img alt="React 18" src="https://img.shields.io/badge/React-18-61dafb?logo=react&logoColor=white">
  <img alt="TypeScript" src="https://img.shields.io/badge/TypeScript-5.7-3178c6?logo=typescript&logoColor=white">
  <img alt="Vite 5" src="https://img.shields.io/badge/Vite-5-646cff?logo=vite&logoColor=white">
  <img alt="three.js" src="https://img.shields.io/badge/three.js-0.170-000000?logo=threedotjs&logoColor=white">
  <img alt="Gaussian splats via spark" src="https://img.shields.io/badge/Gaussian_splats-spark-ff5c8a">
  <img alt="PWA" src="https://img.shields.io/badge/PWA-installable-5a0fc8?logo=pwa&logoColor=white">
  <img alt="Tests: Vitest + Playwright" src="https://img.shields.io/badge/tests-Vitest_%2B_Playwright-6da55f?logo=vitest&logoColor=white">
  <img alt="Node 18+" src="https://img.shields.io/badge/Node-18%2B-339933?logo=nodedotjs&logoColor=white">
</p>

> Grab the throttle and go flying through **photoreal Gaussian‑splat worlds** — reconstructed
> from real places — right in your browser. No install, no launcher, no 40 GB download.
> Just a jet, a point cloud, and the whole sky.

**▶ Play it now: [game.preservemy.world](https://game.preservemy.world/)** — or run it locally in ~2 minutes (below).

<p align="center">
  <img alt="Flying a jet through a photoreal Gaussian‑splat world, HUD and radar live" src="docs/media/gameplay.gif" width="100%">
  <br>
  <em>Real gameplay: banking through a Gaussian‑splat reconstruction with the full HUD, radar and throttle live.</em>
</p>

Myworld Flight is a small-but-serious **WebGL flight engine** built with React Three Fiber and
[`@sparkjsdev/spark`](https://sparkjs.dev). Instead of hand‑modelled polygons, it flies you through
**Gaussian splats** — the fuzzy, gorgeous 3D reconstructions you get from photogrammetry. A point‑cloud
preview loads instantly while the full splat scene streams in behind it, so there's something to look
at from the very first frame.

It's part flight sim, part world explorer, part little creative sandbox. Buckle up. 🛩️

---

## 🆕 What's new in this release

The engine just got a serious tune‑up. Fresh out of the hangar:

- **👻 Ghost replay — race your own best line.** Set a route time and the run is recorded as a
  lightweight pose track. Fly it again and a translucent *ghost jet* re‑flies your personal best
  beside you, frame‑for‑frame, so you can shave corners against yourself. Ghosts are keyed to the
  exact ring layout they were set on, so you're always racing an honest lap. (`src/lib/ghostReplay.ts`)
- **📸 Photo Mode — snap the postcard.** Press **P** (or tap the shutter) for a clean, HUD‑free frame
  of the splat world with telemetry stamped in the corner. Shots collect in an in‑session filmstrip
  you can re‑download or bin. (`src/components/PhotoMode.tsx`)
- **🧪 A/B start‑hero — measure the first five seconds.** The landing overlay ships in two
  interchangeable layouts, switchable per‑URL with `?variant=b` — no build flag, no redeploy. Same
  props, different copy and CTA hierarchy: exactly what you want to split‑test. (See
  [`docs/landing-variants.md`](docs/landing-variants.md).)
- **♿ Accessibility + perf pass.** Keyboard focus rings on every control, `prefers-reduced-motion`
  support that stills the ambient animation, landmark/dialog semantics — and the heavy editor panels
  are now **code‑split**, dropping the main bundle from ~297 kB to ~150 kB so first flight loads faster.
- **🛡️ Robustness net.** A root React error boundary catches runtime blow‑ups instead of white‑screening,
  bigger touch hit‑areas for thumbs, and overflow guards so the HUD never spills off small screens.
- **✅ Real test coverage.** A **Vitest** unit suite (flight tuning, prop collision, scene data, room
  client, share config — 40 tests) plus a **Playwright** boot smoke test, wired into GitHub Actions CI.
- **🔎 Discoverability.** Rich SEO/OpenGraph/Twitter meta, JSON‑LD, `sitemap.xml`, `robots.txt` and a
  polished PWA manifest, so a shared link previews nicely and the game is crawlable out of the box.

---

## ✨ What's in the cockpit

- **🌍 Real Gaussian‑splat scenes** — fly through actual `.ply` reconstructions, not boxy game levels.
  A live point‑cloud preview keeps the world visible while the heavy splat data streams in.
- **🎮 A proper flight model** — throttle, altitude, boost, and a *safe playable layer* that keeps
  you from wandering off into the void. Tunable via `src/lib/flightTuning.ts`.
- **🎯 Rings, targets & collectibles** — chase a route of rings against the clock, with best‑time
  tracking, a run summary at the end, and now a **ghost of your best lap** to chase.
- **🧭 A full HUD** — compass, radar mini‑map, altitude/throttle gauges, target guidance, and a
  combat HUD, all built as composable React overlays.
- **🛠️ In‑browser scene builder** — drop creative props, define editor zones, align the splat scene,
  and script simple behaviours with the tiny built‑in creative runtime.
- **👥 Multiplayer rooms** — a lightweight Python (`aiohttp`) room server lets friends share a scene,
  see each other's jets, and hand a map version around via a share link.
- **📱 Installable PWA** — manifest + service worker, landscape‑aware, touch‑friendly. Add it to your
  home screen and it behaves like a native app.
- **🎧 Curated sound** — engine loops, boosts, collect/collision cues (Kenney CC0 packs), with OGG +
  MP3 fallbacks so Safari doesn't sulk.

<p align="center">
  <img alt="Start overlay — point‑cloud preview with the world streaming in" src="docs/media/shot-start-dark.jpg" width="49%">
  <img alt="In‑flight over a Gaussian‑splat world with the full HUD" src="docs/media/shot-gameplay-dark.jpg" width="49%">
  <br>
  <em>Left: the instant point‑cloud loader while the splat scene streams in. Right: mid‑flight with rings, radar and gauges live.</em>
</p>

---

## 🧪 A/B: two ways to take off

The very first screen a player sees ships in two interchangeable heroes, chosen at runtime by a URL
parameter — no rebuild, no env var:

| Variant | URL | Vibe |
| --- | --- | --- |
| **A** (default) | `/` or `/?variant=a` | Compact HUD card, 3‑up action grid — *"Experimental 3D reconstruction demo"* |
| **B** | `/?variant=b` | Centered marketing hero, one dominant **Launch flight** button — *"Fly real worlds. No install. Just the sky."* |

Both share the same live loader and prop contract, so you can route a slice of traffic to `?variant=b`
at the edge and read your analytics against the two paths. Full write‑up in
[`docs/landing-variants.md`](docs/landing-variants.md).

---

## 🚀 Quick start (zero to flying in ~2 minutes)

You'll need **Node 18+** (Node 22 is what it's tested on) and **npm**. That's it for the game itself.

```bash
# 1. Grab the code
git clone https://github.com/waleedsworld/preservemy-world-game-engine.git
cd preservemy-world-game-engine

# 2. Install the deps
npm install

# 3. Take off in dev mode
npm run dev
# → open the printed URL (defaults to http://localhost:5173)
```

That's the whole ritual. The first load streams a demo Gaussian scene from a remote host, so give it
a few seconds on the "Loading 3D scene…" bar the first time.

### Build for production

```bash
npm run build      # type-checks with tsc, then bundles with Vite → dist/
npm run preview    # serve the built dist/ locally to sanity-check it
```

The build splits the heavy 3D runtime (three.js, react, spark) into a long‑lived `vendor` chunk, and
the in‑browser editor panels are lazy‑loaded, so shipping a game tweak doesn't force everyone to
re‑download megabytes of library code — and players who never open the builder never pay for it.

### ✅ Run the tests

```bash
npm test           # Vitest unit suite (40 tests, ~1s)
npm run test:e2e   # Playwright boot smoke test (needs: npx playwright install)
```

CI runs both on every push via `.github/workflows/ci.yml`.

### 📜 npm scripts at a glance

| Script | What it does |
| --- | --- |
| `npm run dev` | Vite dev server with HMR on `0.0.0.0:5173` |
| `npm run build` | Type-check (`tsc --noEmit`) then bundle to `dist/` |
| `npm run preview` | Serve the built `dist/` on `0.0.0.0:4173` to sanity-check |
| `npm test` | Run the Vitest unit suite |
| `npm run test:e2e` | Run the Playwright boot smoke test |
| `npm run room-server` | Start the Python multiplayer room broker (`share-server.py`) |

The production bundle is fully static — `dist/` drops onto any static host (Cloudflare Pages,
Netlify, GitHub Pages, an S3 bucket). It ships a `manifest.webmanifest`, service worker, `robots.txt`,
and `sitemap.xml`, so it installs as a PWA and is crawlable out of the box.

---

## 👥 Optional: run the multiplayer room server

Want to fly with friends? There's a tiny Python room server (`share-server.py`) that brokers player
positions and shared map versions over WebSockets.

```bash
# needs Python 3.9+ (it will bootstrap its own venv on first run)
pip install -r requirements.txt      # just aiohttp
npm run room-server                  # → listens on 0.0.0.0:8765
```

Point the game at it and share the room link. Everyone in the room sees everyone else's jet in
real time via the `RemotePlayers` layer.

---

## 📱 It works on your phone

The HUD, overlays, and menus reflow for small screens, and a landscape guard nudges you to rotate for
the best view. Bigger touch hit‑areas mean thumbs don't miss. Here it is on a phone — the start menu
collapses into a tidy grid:

<p align="center">
  <img alt="Mobile layout" src="docs/media/shot-mobile.jpg" width="320">
</p>

---

## 🗺️ How the pieces fit together

```
src/
  App.tsx                # the conductor — game state, modes, scene lifecycle
  components/            # React overlays & 3D pieces
    GaussianScene.tsx    #   the splat renderer (spark)
    FlightController.tsx #   flight physics + input
    GhostJet / GhostReplayHUD   # race your best lap (NEW)
    PhotoMode.tsx        #   HUD-free snapshot camera (NEW)
    ErrorBoundary.tsx    #   root runtime safety net (NEW)
    StartOverlay / StartOverlayVariantB  # A/B start hero (NEW)
    GameHUD / RadarMap / CombatHUD / TargetGuide ...
    SceneBuilderPanel / EditorZones / CreativeProps  # the sandbox (lazy-loaded)
    RemotePlayers.tsx    #   other players' jets
  lib/
    ghostReplay.ts       # record + play back the best-lap ghost (NEW)
    variant.ts           # URL-driven A/B selection (NEW)
    sceneData.ts         # load + align splat bundles, seed collectibles
    flightTuning.ts      # all the feel knobs
    roomClient.ts        # multiplayer client
    creativeRuntime.ts   # the tiny scripting language for props
    shareConfig.ts       # encode/decode scene config in the URL hash
tests/
  unit/                  # Vitest suites (NEW)
  e2e/smoke.spec.ts      # Playwright boot test (NEW)
public/
  loader-point-cloud.json  # instant preview cloud
  trajectory.json          # the "watch route" fly-through
  sfx/                     # Kenney CC0 sound effects
share-server.py            # the multiplayer room broker (aiohttp)
```

---

## 🕹️ Controls & tips

- **W / S** move, **A / D** turn, **↑ / ↓** altitude, **M** mark, **R** return, **N** target, **P** home.
- **📸 P (or the shutter)** — Photo Mode: a clean, HUD‑free postcard with telemetry stamped in.
- **Watch route** — sit back and let the camera fly the demo trajectory. Great for a first look.
- **Config** — tweak the game mode and scene settings; the config lives in the URL hash, so you can
  share an exact setup with a link.
- **Align** — nudge the splat scene into place if a reconstruction sits a little off‑centre.
- **Throttle / ALT** — right‑side sliders (or keys) for speed and altitude. Mind the safe layer!

---

## 🧰 Tech stack

| Bit | What it does |
| --- | --- |
| **React 18 + TypeScript** | UI, overlays, game state |
| **React Three Fiber + three.js** | the 3D scene graph |
| **@sparkjsdev/spark** | Gaussian‑splat rendering |
| **Vite 5** | dev server + production bundling (vendor split + lazy editor) |
| **Vitest + Playwright** | unit + boot tests, run in GitHub Actions CI |
| **aiohttp (Python)** | the multiplayer room server |
| **PWA (manifest + service worker)** | installable, offline‑aware shell |

---

## 📝 A note on the demo scene & sound

The default Gaussian scene streams from a remote host and is just there to show the engine off. Swap
`scene-manifest.json`'s `plyUrl` for your own `.ply` reconstruction and it's your world now. Sound
effects come from [Kenney](https://kenney.nl)'s wonderful CC0 packs — see `public/sfx/README.md` for
the exact attributions.

---

Made with too much throttle and not enough runway. Happy flying. 🛫
