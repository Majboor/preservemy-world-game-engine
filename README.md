# ✈️ Myworld Flight — a browser flight game over real 3D reconstructions

> Grab the throttle and go flying through **photoreal Gaussian‑splat worlds** — reconstructed
> from real places — right in your browser. No install, no launcher, no 40 GB download.
> Just a jet, a point cloud, and the whole sky.

![In‑flight over a Gaussian‑splat world](docs/media/ingame.png)

Myworld Flight is a small-but-serious **WebGL flight engine** built with React Three Fiber and
[`@sparkjsdev/spark`](https://sparkjs.dev). Instead of hand‑modelled polygons, it flies you through
**Gaussian splats** — the fuzzy, gorgeous 3D reconstructions you get from photogrammetry. A point‑cloud
preview loads instantly while the full splat scene streams in behind it, so there's something to look
at from the very first frame.

It's part flight sim, part world explorer, part little creative sandbox. Buckle up. 🛩️

---

## ✨ What's in the cockpit

- **🌍 Real Gaussian‑splat scenes** — fly through actual `.ply` reconstructions, not boxy game levels.
  A live point‑cloud preview keeps the world visible while the heavy splat data streams in.
- **🎮 A proper flight model** — throttle, altitude, boost, and a *safe playable layer* that keeps
  you from wandering off into the void. Tunable via `src/lib/flightTuning.ts`.
- **🎯 Rings, targets & collectibles** — chase a route of rings against the clock, with best‑time
  tracking and a run summary at the end.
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
- **📸 Photo mode** — press **P** (or tap the shutter) to snap a clean, HUD‑free postcard of the
  splat world, telemetry stamped in the corner. Shots collect in an in‑session filmstrip you can
  re‑download or discard.

![Start overlay — point‑cloud preview with the world streaming in](docs/media/start.png)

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

The build splits the heavy 3D runtime (three.js, react, spark) into a single long‑lived `vendor`
chunk, so shipping a game tweak doesn't force everyone to re‑download megabytes of library code.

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
the best view. Here it is on a phone in landscape — the start menu collapses into a tidy 2×2 grid:

![Mobile landscape layout](docs/media/mobile.png)

---

## 🗺️ How the pieces fit together

```
src/
  App.tsx                # the conductor — game state, modes, scene lifecycle
  components/            # 27 React overlays & 3D pieces
    GaussianScene.tsx    #   the splat renderer (spark)
    FlightController.tsx #   flight physics + input
    GameHUD / RadarMap / CombatHUD / TargetGuide ...
    SceneBuilderPanel / EditorZones / CreativeProps  # the sandbox
    RemotePlayers.tsx    #   other players' jets
  lib/
    sceneData.ts         # load + align splat bundles, seed collectibles
    flightTuning.ts      # all the feel knobs
    roomClient.ts        # multiplayer client
    creativeRuntime.ts   # the tiny scripting language for props
    shareConfig.ts       # encode/decode scene config in the URL hash
public/
  loader-point-cloud.json  # instant preview cloud
  trajectory.json          # the "watch route" fly-through
  sfx/                     # Kenney CC0 sound effects
share-server.py            # the multiplayer room broker (aiohttp)
```

---

## 🕹️ Controls & tips

- **Watch route** — sit back and let the camera fly the demo trajectory. Great for a first look.
- **Config** — tweak the game mode and scene settings; the config lives in the URL hash, so you can
  share an exact setup with a link.
- **Align** — nudge the splat scene into place if a reconstruction sits a little off‑centre.
- **Throttle / ALT** — right‑side sliders (or keys) for speed and altitude. Mind the safe layer!

---

## 🌐 Live demo

**Deploying soon** — a hosted build is on the way. In the meantime, `npm run dev` gets you flying
locally in under two minutes.

---

## 🧰 Tech stack

| Bit | What it does |
| --- | --- |
| **React 18 + TypeScript** | UI, overlays, game state |
| **React Three Fiber + three.js** | the 3D scene graph |
| **@sparkjsdev/spark** | Gaussian‑splat rendering |
| **Vite 5** | dev server + production bundling |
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
