# Prototype baseline - 2026-12-14

Tested main at 3aa26fc using Node 24.8.0, npm 11.6.0 and Vite 8.2.2. Copied the manifests, HTML, src and public into a fresh temporary directory. npm ci --no-audit --no-fund installed 40 packages, then npm run build transformed 18 modules. The repository has dev, build and preview scripts. It has no automated test or lint command.

## Repeatable desktop smoke test

Run npm run build and serve dist with npm run preview. The following passed in headless Chrome against the production build at the server root.

1. Open the page. Confirm the 320 x 180 Canvas draws the orange player in Central Hub at (154, 84).
2. Walk right below the terminal and hold Up. The player stops at its lower edge. Press E to open the terminal, then Escape to close it.
3. Walk down and right to the door. Press E. The loading panel appears and the destination reads Test Room.
4. Use Enter at the return door. Confirm Central Hub. Walk back to its door and enter again. The transition completes without waiting for the first-visit load duration.

No uncaught JavaScript exception was observed during this route. A separate module exercise checked the proximity prompt and game-loop draw calls. The real browser run covered mixed WASD and arrow input. Full visual review, other browsers, touch and deployment remain open.

## Release verification

At each sprint milestone, record the build and its gate in this file. At release, run the full chain from a fresh save, refresh at mission and ending boundaries, resume an existing save, reset it, verify every locked entrance, reward, collectible, achievement, Codex entry, level cap and restoration total. Exercise Arcade retry and replay, sound controls, credits and post-game revisiting. Repeat essential controls on desktop, tablet and mobile and smoke-test a production build under the actual Pages path.

## Handoff inventory

- Git started on main at 3aa26fc (build 11), aligned with the local origin/main ref. AGENTS.md was already untracked. Both tracked diffs were empty. Git stores tracked nonempty text as LF; 20 files had CRLF working copies and 12 had LF. No bulk normalization is needed.
- main.js mounts ui/ui.js and starts core/game.js. The live game uses core input/state/loader, entities/player, rooms/index and the small renderer, collision, interaction and transition modules. app.js, data/locations.js and navigation-system.js are empty alternatives; there is one active room registry. The reference folder contains empty files.
- There are 23 empty JS/CSS files under src. Scene/component directories hold .gitkeep files. Save, profile, ordered mission state, XP, achievements, Codex, fragments, restoration and settings have no functional implementation. The localized terminal panel is the only gameplay overlay with an action.
- The Hub and Test Room use primitive geometry and a rectangle player. The four destination sectors, gated access, final Hub, player facing and animation are outstanding. Existing public art includes branding, mascot, profile background and seven local font files. Six separate concept images are development references.
- Welcome, intro, registration, full HUD, dialogue, mission/Profile/Codex/settings interfaces, notifications, Arcade, synchronization, ending, credits and post-game play are outstanding. The Canvas scales to frame width; touch input and device QA remain outstanding. Audio directories contain placeholders.
- README, credits, inspirations and release review were empty. The asset-source document contains an example only. node_modules and dist are ignored; no tracked build output or Pages workflow was found. Package version 0.0.0 was retained during audit; align the release version at the final gate.
