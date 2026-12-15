# 🗺️ Development Roadmap

# GTV Digital World

> *From blueprint to playable world to final release.*

---

# 📌 Project Status

| Stage | Status |
|---|---|
| Concept | ✅ Complete |
| Blueprint | ✅ Revised |
| Planning | ✅ Revised |
| Concept Art | ✅ Complete |
| Prototype Preparation | ✅ Complete |
| Development | ✅ Complete |
| Final Asset Production | ✅ Complete |
| Testing | ✅ Local release checks passed |
| Polish | ✅ Complete |
| Release | 🟡 Ready for owner publication |

---

## Completion sprint from build 11

The following order governs implementation after the handoff audit. The detailed phase lists below retain the product requirements. Each row depends on the previous gate. Build and update the master checklist and testing record at each gate.

| Milestone | Complexity | Gate |
|---|---|---|
| 1. Prototype baseline | Small | Clean install and build; run the desktop terminal and two-room round trip. Passed on 2026-12-14. |
| 2. Save and explorer profile | Medium | Register a name, autosave, refresh and resume the same explorer; reset and register anew. Handle unreadable or unavailable storage without blocking boot. |
| 3. Finite mission and reward data | Large | Exercise the eight ordered transitions with fixtures; reject skipped steps and duplicate rewards, track required fragments, achievements and Codex, reach Level 10 and exactly 100% at completion. |
| 4. Five playable rooms and loading | Large | Build the Hub and four sectors with reusable Canvas pieces. Walk entrances and exits; verify spawns, collision, locked access after reload, first visits and cached returns. Exercise real asset loading and applicable preload. |
| 5. Player-facing screens | Large | Start through boot, welcome, intro and registration. Resume through welcome. Use HUD, dialogue, missions, Profile, Codex, settings and notifications by keyboard; overlays suspend play and close cleanly. |
| 6. Mission interactions | Large | Wire objectives, story objects and one-time rewards to rooms. Play missions 1-4, check archive and synchronization prerequisites with saved fixtures. Reserve the Arcade success event and ending for the next gates. |
| 7. Arcade | Medium | Complete mission 5 through one mini-game; retry after failure, replay without duplicate rewards, then complete missions 6-7 through required knowledge and fragment recovery. |
| 8. Synchronization and ending | Medium | From a fresh save finish all eight missions in order without grinding. Verify restored Hub, Level 10, 100%, ending, credits, refresh and post-game room visits and Arcade replay. |
| 9. Presentation and controls | Medium | Verify player facing, idle/walk, local fonts, readable layouts, touch movement/interaction, music, SFX and saved volume controls on desktop and touch layouts. Record asset sources. |
| 10. Release and freeze | Large | Clean install/build, fresh/resumed/reset runs, production subpath and deployed Pages smoke tests, README, attributions and release review. Close blockers, record v1.0.0 completion, then maintenance only. |


# 🧠 Phase 1 - Blueprint

**Goal:** Define the game before production.

- [x] Blueprint Questionnaire
- [x] Game Design Document
- [x] World Map
- [x] Story Outline
- [x] Gameplay Flow
- [x] Game Systems
- [x] UI Flow
- [x] Wireframes
- [x] Revise gameplay presentation to 2D top-down pixel art
- [x] Add Canvas-based exploration
- [x] Add room-based world structure
- [x] Add hybrid loading strategy

### Result

GTV Digital World is defined as a small top-down 2D pixel-art browser adventure with Canvas gameplay and HTML/CSS interface overlays.

---

# 📋 Phase 2 - Production Planning

**Goal:** Convert the revised blueprint into an actionable plan.

- [x] Development Roadmap
- [x] Feature Scope
- [x] Asset Checklist
- [x] TODO Checklist
- [x] Dev Journal

---

# 🎨 Phase 3 - Visual Direction and Prototype Preparation

## Existing Assets

- [x] Organize GTV branding
- [x] Add Nunito
- [x] Add Dosis

## Concept Art

- [x] Central Hub
- [x] Mission Terminal
- [x] Developer Lab
- [x] Community Hall
- [x] Arcade
- [x] Ending Restored World
- [x] Move concept art to `docs/references/concept-art/`

## Prototype Placeholders

- [x] Temporary player sprite
- [x] Temporary floor tile
- [x] Temporary wall tile
- [x] Temporary door
- [x] Temporary terminal

### Milestone

> **Ready to begin programming without waiting for final pixel art.**

---

# 🛠️ Phase 4 - Project Foundation

- [x] Initialize Vite
- [x] Configure Vite
- [x] Verify development server
- [x] Connect existing project folders
- [ ] Create global CSS variables
- [ ] Load local fonts
- [ ] Load branding
- [x] Create main HTML structure
- [x] Create game Canvas
- [x] Configure pixelated Canvas scaling
- [ ] Create application state
- [x] Create game loop
- [x] Confirm Canvas renders successfully

### Milestone

> **GTV Digital World boots and displays a working Canvas.**

---

# 🧪 Phase 5 - First Playable Prototype

Implementation order:

1. Input System
2. Temporary Player
3. Player Movement
4. Delta Time
5. Temporary Room
6. Collision
7. Interaction Range
8. Interaction Prompt
9. Interactive Terminal
10. Door / Exit
11. Second Temporary Room
12. Room Transition
13. Fade Transition
14. Asset Loader
15. Loading Overlay

### First Playable Requirements

- [x] Move with WASD / Arrow Keys
- [x] Collide with walls
- [x] Approach a terminal
- [x] Press `E` to interact
- [x] Open an HTML/CSS interface
- [x] Approach a door
- [x] Transition to another room
- [x] See a loading screen if required
- [x] Return to the original room

### Milestone

> **FIRST PLAYABLE PROTOTYPE**

---

# ⚙️ Phase 6 - Core Game Architecture

- [x] Input System
- [x] Rendering System
- [x] Player Movement System
- [x] Collision System
- [x] Room / Map System
- [x] Interaction System
- [x] Transition System
- [x] Asset Loading System
- [x] State Management
- [x] Save System
- [x] Player Profile System
- [x] Mission System
- [x] Progression System
- [x] Achievement System
- [x] Codex System
- [x] UI Feedback System
- [x] Settings System
- [x] Audio System foundation

---

# 🎨 Phase 7 - Final Pixel-Art Asset Production

## Player

- [ ] Final Digital Explorer sprites
- [ ] Idle animations
- [ ] Walking animations

## Shared World

- [ ] Floor tiles
- [ ] Wall tiles
- [ ] Doors
- [ ] Terminals
- [ ] Shared decorations
- [ ] Holographic objects

## Locations

- [ ] Central Hub tiles / objects
- [ ] Mission Terminal tiles / objects
- [ ] Developer Lab tiles / objects
- [ ] Community Hall tiles / objects
- [ ] Arcade tiles / objects

## Progression Graphics

- [ ] Network Fragment
- [ ] Achievement badges
- [ ] Icons

---

# 🌐 Phase 8 - Build Final Rooms

Development order:

1. Central Hub
2. Mission Terminal
3. Developer Lab
4. Community Hall
5. Arcade

Each room must include:

- [ ] Tile layout
- [ ] Collision
- [ ] Spawn points
- [ ] Interactive objects
- [ ] Entrances / exits
- [ ] Mission hooks
- [ ] Location loading bundle
- [ ] Final decoration

---

# 🎯 Phase 9 - Missions and Story Progression

- [x] Mission 1 - Establish Connection
- [x] Mission 2 - Activate Mission Terminal
- [x] Mission 3 - Restore Developer Lab
- [x] Mission 4 - Reconnect Community Hall
- [x] Mission 5 - Reactivate Arcade
- [x] Mission 6 - Recover Knowledge Archive
- [x] Mission 7 - Prepare Core Synchronization
- [x] Mission 8 - Restore GTV Network
- [ ] XP rewards
- [ ] Level progression
- [ ] Level 10 cap
- [ ] Network restoration percentage
- [ ] Network Fragments
- [ ] Location unlocking
- [ ] Hub restoration visual states
- [ ] Ending unlock

---

# 🖥️ Phase 10 - Interface Systems

- [x] Gameplay HUD
- [ ] Mission overlay
- [ ] Dialogue system
- [ ] Profile overlay
- [ ] Codex overlay
- [ ] Settings overlay
- [ ] Interaction prompt
- [ ] Loading screens
- [x] Notifications
- [ ] Achievement popup
- [ ] Level-up feedback

Most interface styling should be created with HTML/CSS/SVG.

---

# 🕹️ Phase 11 - Arcade Mini-Game

- [x] Finalize mini-game rules
- [x] Build mini-game
- [x] Add score / result
- [x] Add retry behavior
- [x] Connect mission completion
- [x] Connect XP reward
- [x] Connect achievement

---

# ✨ Phase 12 - Visual and Audio Polish

- [ ] Holographic CSS effects
- [x] Scene fades
- [x] Pixel-art animations
- [x] Hub restoration effects
- [ ] Button effects
- [x] Notifications
- [ ] Mission completion effects
- [ ] Achievement effects
- [x] Ending synchronization
- [x] Background music
- [x] Sound effects
- [ ] Audio balancing

---

# 📱 Phase 13 - Responsive Support

Priority:

1. Desktop
2. Tablet
3. Mobile

- [x] Desktop final layout
- [x] Canvas scaling
- [x] Tablet adaptation
- [x] Mobile basic support
- [x] Touch controls
- [x] Text scaling
- [x] Menu resizing

---

# 🧪 Phase 14 - Testing

- [ ] Fresh game
- [x] Full playthrough
- [ ] Player movement
- [ ] Collision
- [ ] Interaction
- [ ] Room transitions
- [ ] Asset loading
- [ ] Background preloading
- [ ] Save
- [ ] Reload
- [ ] Reset
- [ ] Missions
- [ ] XP
- [ ] Level cap
- [ ] Achievements
- [ ] Codex
- [ ] Locked rooms
- [ ] Arcade
- [ ] Settings
- [ ] Audio
- [x] Ending
- [x] Credits
- [ ] Browser refresh
- [x] Desktop resolutions
- [x] Tablet
- [ ] Mobile

All discovered problems go into:

```text
docs/testing/bug-log.md
```

---

# 🚀 Phase 15 - Release

- [ ] Final bug review
- [ ] Final credits
- [ ] Final asset attribution
- [ ] README
- [ ] Screenshots
- [x] Production build
- [ ] GitHub Pages deployment
- [ ] Test deployed build
- [x] Version 1.0 release review
- [ ] Tag `v1.0.0`
- [ ] Final release commit

---

# 🏁 Final Development Flow

```text
Blueprint
    ↓
Planning
    ↓
Concept Art
    ↓
Prototype
    ↓
Core Systems
    ↓
Final Pixel Art
    ↓
Playable Rooms
    ↓
Missions
    ↓
Interface
    ↓
Arcade
    ↓
Polish
    ↓
Testing
    ↓
Release
    ↓
GTV Digital World v1.0.0
```

After Version 1.0.0, the project enters maintenance-only mode.

---

**End of Development Roadmap**
