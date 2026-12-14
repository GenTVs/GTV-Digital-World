# AGENTS.md - GTV Digital World

## Project Goal

Finish GTV Digital World Version 1.0 as a small, polished, finite 2D top-down pixel-art browser adventure.

This is a completion project, not an expanding live-service project. The existing blueprint and planning documents define the intended product. Do not redesign the project into a larger RPG or add new features outside Version 1.0 scope.

After Version 1.0, only maintenance is intended: bug fixes, accessibility fixes, performance fixes, documentation corrections, broken asset corrections, and minor visual polish.

## Source of Truth

Read the repository documentation before substantial implementation.

Primary product and scope sources, in priority order:

1. `docs/planning/feature-scope.md` - hard Version 1.0 scope and exclusions
2. `docs/blueprint/game-design-document.md` - product vision and success criteria
3. `docs/blueprint/gameplay-flow.md` - player journey and mission flow
4. `docs/blueprint/story-outline.md` - story, mission order, rewards, ending
5. `docs/blueprint/game-systems.md` - intended architecture and systems
6. `docs/blueprint/ui-flow.md` and `docs/blueprint/wireframes.md` - interface behavior
7. `docs/blueprint/world-map.md` - rooms and world structure
8. `docs/planning/development-roadmap.md` and `docs/planning/todo-checklist.md` - production tracking
9. `docs/planning/asset-checklist.md` - required asset work

If documents conflict, preserve the smaller Version 1.0 scope and prefer the most specific/current revised document. One known naming mismatch exists: Mission 3 should be normalized to **Restore Developer Lab**, not "Restore Developer Terminal".

## Five Immutable Rules

1. Desktop first.
2. Every location must have a purpose.
3. Progress is finite.
4. Learning happens through interaction.
5. Finish before expanding.

## Required Version 1.0 Experience

The finished game must support this complete flow:

```text
Start Game
    ↓
Intro Story
    ↓
Create Digital Explorer
    ↓
Explore Central Hub
    ↓
Complete 8 Main Missions
    ↓
Visit Mission Terminal, Developer Lab, Community Hall, and Arcade
    ↓
Recover required Codex knowledge and Network Fragments
    ↓
Reach Level 10
    ↓
Restore Network to 100%
    ↓
Final Synchronization
    ↓
Ending
    ↓
Credits
```

The eight missions are:

1. Establish Connection
2. Activate Mission Terminal
3. Restore Developer Lab
4. Reconnect Community Hall
5. Reactivate Arcade
6. Recover Knowledge Archive
7. Prepare Core Synchronization
8. Restore GTV Network

## Explicitly Out of Scope

Do not add:

- 3D gameplay
- combat, enemies, weapons, bosses
- giant/open/procedural worlds
- multiplayer or networking
- backend accounts or database
- shops, currencies, crafting
- endless progression
- multiple story campaigns
- DLC, seasons, daily missions, live-service systems
- extra locations after release
- multiple Arcade games
- full character customization
- voice acting
- large cinematic video files

## Existing Technical Direction

Keep the existing stack unless a change is necessary to finish Version 1.0:

- Vite
- HTML5 Canvas for playable rooms
- HTML/CSS for HUD and overlays
- JavaScript ES modules
- LocalStorage for persistence
- GitHub Pages deployment

The current prototype already demonstrates:

- Canvas rendering
- game loop
- keyboard input
- delta-time movement
- collision
- interaction prompts
- terminal overlay
- multiple rooms
- interactive doors
- fade transitions
- simulated location loading
- in-session loading cache
- background preload prototype
- modularized input/rendering/collision/interaction/transition/loading/room code

Preserve working behavior while extending it.

## Current Missing Major Systems

At handoff, these remain substantially unfinished or empty:

- player facing/animation and final player art
- Save System
- Player Profile System
- Mission System
- Progression / XP / Level System
- Achievement System
- Codex System
- UI Feedback / notifications
- Settings System
- Audio System
- final room data and assets for all five playable locations
- welcome screen and initial loading flow
- intro story and player registration
- gameplay HUD
- mission/dialogue/profile/codex/settings overlays
- Arcade mini-game
- final synchronization and ending
- credits
- responsive/touch support
- test suite/checklists and release review
- README and final attribution
- GitHub Pages production setup

Several placeholder files are intentionally empty. Implement or remove them as appropriate; do not preserve empty architecture merely for appearance.

## Asset Direction

The high-detail images under `docs/references/concept-art/` are concept references, not mandatory gameplay backgrounds.

Playable rooms should be lightweight pixel-art-style compositions built from reusable visual pieces and/or Canvas primitives. Do not turn the project into a heavy art-production exercise. The goal is a coherent, attractive v1 that can ship.

Use existing branding and local fonts where appropriate.

If third-party assets are introduced, record creator/source/license/attribution in `docs/references/asset-sources.md` and final credits.

Prefer original CSS/Canvas/SVG/simple generated-in-code visuals when practical so licensing stays simple.

## Quality Bar

Aim for "small but finished," not "large but impressive."

The game should:

- boot reliably
- present a coherent visual identity
- have no obvious dead buttons or placeholder-only screens in the final build
- communicate objectives clearly
- save meaningful progress across refreshes
- allow reset of save data
- prevent sequence-breaking locked-area access
- complete all 8 missions in a finite playthrough
- reach Level 10 naturally by story completion without grinding
- restore the network to exactly 100%
- support post-game revisiting and Arcade replay
- have no critical console errors
- build successfully with `npm run build`
- work from the production build and GitHub Pages base path

## Implementation Approach

Work milestone by milestone. Before broad changes, inspect existing code and documentation. Preserve working behavior unless a deliberate replacement is tested.

For each milestone:

1. Inspect relevant code/docs.
2. Implement the smallest complete slice.
3. Run relevant tests/build checks.
4. Fix regressions.
5. Update `docs/planning/todo-checklist.md`, `docs/planning/development-roadmap.md`, and testing docs accurately.
6. Summarize what changed and what remains.

Do not mark checklist items complete merely because scaffolding exists. Mark them complete only when they are implemented and verified.

## Suggested Production Milestones

1. Repository hygiene and baseline verification
2. Save + player registration/profile foundation
3. Mission + progression + achievements + Codex data/systems
4. Final room registry and locked/unlocked world progression
5. Welcome/intro/HUD/dialogue/mission/profile/codex/settings UI
6. Complete all 8 mission interactions and rewards
7. Build one focused Arcade mini-game
8. Final synchronization, ending, credits, post-game state
9. Visual polish, player animation, audio, responsive/touch support
10. Full QA, production build, GitHub Pages, README, credits, v1.0 release review

## Repository Hygiene

Do not commit `node_modules` or generated build output unless the existing deployment strategy explicitly requires it.

Normalize line endings consistently and avoid creating huge line-ending-only diffs.

Be careful with case-only file renames on Windows. The repository has had `Credits.md`/`credits.md` and `Inspirations.md`/`inspirations.md` naming differences. Normalize references and filenames deliberately.

Do not rewrite Git history.

Do not make commits unless the user explicitly asks Codex to commit. If commits are requested, use milestone-sized commits with descriptive messages.

## Coding Style

Follow the user's compact formatting preference:

- Keep short contents inside `()`, `{}`, `[]`, and HTML tags on one line when practical.
- Single short objects/arguments should stay inline, e.g. `res.json({ message: "OK" });`.
- Do not vertically expand every short function call or object.
- Horizontal scrolling is acceptable when it preserves parent-child readability.
- Expand vertically when there are several items or genuine complexity.
- Omit optional trailing commas.
- Use tabs for indentation where consistent with the repository.
- Use normal hyphen `-`, not typographic long dashes, in project-authored content/comments.

Do not perform broad formatting-only rewrites unrelated to the task.

## Testing and Verification

At minimum, verify:

- `npm install` / dependency install succeeds from a clean state
- `npm run build` succeeds
- fresh-save playthrough
- existing-save reload
- reset save
- movement/collision/interactions
- locked/unlocked room progression
- transitions/loading
- all eight missions
- XP and Level 10 cap
- achievements
- Codex unlocks
- network restoration percentage
- Arcade success/retry
- settings/audio behavior if audio exists
- ending/credits/post-game
- browser refresh behavior
- desktop responsive layout
- tablet/basic mobile layout and touch controls if retained by scope

Document discovered defects in the testing docs and fix release-blocking issues before v1.0.

## Stop Condition

Stop adding product features when Version 1.0 acceptance criteria are met.

Do not invent a Version 1.1 roadmap. Do not propose DLC or expansions as part of the completion task.

The desired final state is:

```text
[x] GTV DIGITAL WORLD v1.0.0 COMPLETE
```
