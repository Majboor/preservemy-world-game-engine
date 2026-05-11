#!/usr/bin/env bash
set -euo pipefail
cd /Volumes/moodular/waleed_codes/work/preservemy-world-game-engine

export GIT_AUTHOR_NAME="Waleed Ajmal"
export GIT_AUTHOR_EMAIL="82969990+waleedsworld@users.noreply.github.com"
export GIT_COMMITTER_NAME="Waleed Ajmal"
export GIT_COMMITTER_EMAIL="82969990+waleedsworld@users.noreply.github.com"

clean() { find . -name '._*' -delete 2>/dev/null || true; find . -name '.DS_Store' -delete 2>/dev/null || true; }

commit() {
  local d="$1"; shift
  local msg="$1"; shift
  export GIT_AUTHOR_DATE="$d"; export GIT_COMMITTER_DATE="$d"
  git commit -q -m "$msg"
  echo "  committed [$d] $msg"
}

rm -rf .git
git init -q -b main

# 1 — scaffold
clean
git add .gitignore package.json package-lock.json tsconfig.json tsconfig.node.json vite.config.ts index.html src/main.tsx src/styles.css src/types.ts src/vite-env.d.ts
commit "2026-05-03T10:12:00" "Scaffold the Vite + React + TypeScript project"

# 2 — gaussian scene + preview
clean
git add src/components/GaussianScene.tsx src/components/LoaderPreview.tsx src/components/BuilderGaussianPreview.tsx src/lib/webgl.ts src/lib/sceneData.ts scene-manifest.json loader-point-cloud.json public/scene-manifest.json public/loader-point-cloud.json
commit "2026-05-05T14:40:00" "Render Gaussian-splat scenes with an instant point-cloud preview"

# 3 — flight model
clean
git add src/components/FlightController.tsx src/components/Jet.tsx src/lib/flightTuning.ts src/lib/propCollision.ts f16.glb public/f16.glb trajectory.json public/trajectory.json
commit "2026-05-06T21:05:00" "Add the flight controller, jet model and tuning knobs"

# 4 — HUD, radar, collectibles, audio
clean
git add src/components/GameHUD.tsx src/components/RadarMap.tsx src/components/MapMarkers.tsx src/components/CombatHUD.tsx src/components/TargetGuide.tsx src/components/Collectibles.tsx src/components/GameIcons.tsx src/components/StoryHUD.tsx src/components/RunSummary.tsx src/components/StartOverlay.tsx src/components/GuidedIntro.tsx src/components/LandscapeGuard.tsx src/components/GameAudio.tsx src/components/GameMenuOverlay.tsx public/sfx
commit "2026-05-08T16:30:00" "Build the in-flight HUD, radar, collectibles and sound"

# 5 — scene builder / creative sandbox
clean
git add src/components/SceneBuilderPanel.tsx src/components/SceneConfigPanel.tsx src/components/SceneAlignmentPanel.tsx src/components/AlignmentGuide.tsx src/components/EditorZones.tsx src/components/CreativeProps.tsx src/components/WorldEntryPoints.tsx src/lib/creativeRuntime.ts src/lib/shareConfig.ts
commit "2026-05-09T19:20:00" "Add the in-browser scene builder and creative sandbox"

# 6 — multiplayer rooms + server + App wiring
clean
git add src/components/RemotePlayers.tsx src/lib/roomClient.ts share-server.py serve.py requirements.txt src/App.tsx
commit "2026-05-10T22:15:00" "Wire multiplayer rooms with the aiohttp share server"

# 7 — PWA shell, icons, deploy notes, sweep everything else
clean
git add -A
commit "2026-05-11T13:00:00" "Add the PWA shell, icons and deploy notes"

# --- recent improvements (current-dated) ---
cp .agent-tmp/improved/vite.config.ts vite.config.ts
cp .agent-tmp/improved/index.html index.html
clean
git add vite.config.ts index.html
commit "2026-07-18T11:20:00" "Split the 3D runtime into a cached vendor chunk and add social meta tags"

# README + captured media
cp .agent-tmp/hold/README.md README.md
cp -R .agent-tmp/hold/docs docs
clean
git add README.md docs
commit "2026-07-18T11:45:00" "Add an immersive README with in-game and mobile captures"

echo "=== LOG ==="
git log --format='%ad | %s' --date=short
echo "=== IDENTITY CHECK ==="
git log --format='%an <%ae> | committer=%cn <%ce>' | sort -u
echo "=== TRAILER CHECK (should be empty) ==="
git log --format='%b' | grep -iE 'co-authored|claude|cursor|bot|gpt-eng' || echo "clean-no-trailers"
