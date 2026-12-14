# ✅ GTV Digital World - Master TODO Checklist

> **Rule:** Work from top to bottom when dependencies matter. Prototype before polish. Finish before expanding.

---

# 🧠 PRE-PRODUCTION

## Blueprint

- [x] Blueprint Questionnaire
- [x] Game Design Document
- [x] World Map
- [x] Story Outline
- [x] Gameplay Flow
- [x] Game Systems
- [x] UI Flow
- [x] Wireframes
- [x] Revise project into top-down 2D pixel-art browser game

## Planning

- [x] Development Roadmap
- [x] Feature Scope
- [x] Asset Checklist
- [x] Dev Journal
- [x] Master TODO Checklist
- [x] Patch planning for revised gameplay direction

---

# 🎨 VISUAL DIRECTION

- [x] Organize existing branding
- [x] Add Nunito
- [x] Add Dosis
- [x] Create Central Hub concept art
- [x] Create Mission Terminal concept art
- [x] Create Developer Lab concept art
- [x] Create Community Hall concept art
- [x] Create Arcade concept art
- [x] Create Ending concept art
- [x] Move concept art to `docs/references/concept-art/`

---

# 🧪 PROTOTYPE ASSETS

- [x] Temporary player sprite / rectangle
- [x] Temporary floor tile
- [x] Temporary wall tile
- [x] Temporary door
- [x] Temporary terminal
- [x] Temporary interactive object

Do not create final pixel art yet unless a specific asset is required to continue.

---

# 🛠️ PROJECT FOUNDATION

- [x] Initialize Vite
- [x] Configure Vite
- [x] Verify npm development server
- [x] Connect existing source structure
- [x] Create HTML game shell
- [x] Create Canvas
- [x] Configure Canvas dimensions
- [x] Configure `image-rendering: pixelated`
- [ ] Create CSS variables
- [ ] Create typography
- [ ] Load Nunito
- [ ] Load Dosis
- [ ] Load branding
- [x] Create main JavaScript entry
- [x] Create prototype application state
- [x] Create game loop
- [x] Draw first temporary object to Canvas

---

# 🎮 FIRST PLAYABLE PROTOTYPE

## Input

- [x] Detect keydown
- [x] Detect keyup
- [x] Support WASD
- [x] Support Arrow Keys
- [x] Add `E` interaction input
- [x] Add `Escape` close / cancel input

## Player

- [x] Create temporary player
- [x] Draw player
- [x] Move player
- [ ] Add facing direction
- [x] Add delta-time movement

## Room

- [x] Create temporary room
- [x] Draw floor
- [x] Draw walls
- [x] Add room boundaries

## Collision

- [x] Prevent wall collision
- [x] Prevent object collision
- [x] Test room boundaries

## Interaction

- [x] Create terminal
- [x] Detect interaction range
- [x] Show `[E] Interact`
- [x] Press E to activate terminal
- [x] Open temporary HTML/CSS panel
- [x] Close panel and resume gameplay

## Room Transition

- [x] Create door
- [x] Detect door interaction
- [x] Create second temporary room
- [x] Fade out
- [x] Load destination
- [x] Spawn player
- [x] Fade in
- [x] Return to first room

## Loading

- [x] Create simulated room loader
- [x] Create loading progress state
- [x] Create loading overlay
- [ ] Load real destination bundle
- [x] Cache simulated room readiness
- [ ] Exercise background preloading through gameplay

---

# 🏆 FIRST PLAYABLE MILESTONE

```text
[x] PLAYER CAN MOVE, COLLIDE, INTERACT, AND CHANGE ROOMS
```

Do not begin large-scale final asset production until this milestone works reliably.

---

# ⚙️ CORE SYSTEMS

- [x] Input System
- [x] Rendering System
- [x] Player Movement System
- [x] Collision System
- [x] Room / Map System
- [x] Interaction System
- [x] Transition System
- [ ] Production asset loading and caching
- [x] State Management
- [ ] Save System
- [ ] Player Profile System
- [ ] Mission System
- [ ] Progression System
- [ ] Achievement System
- [ ] Codex System
- [ ] UI Feedback System
- [ ] Settings System
- [ ] Audio System

---

# 🎨 FINAL PIXEL-ART ASSETS

## Player

- [ ] Idle down
- [ ] Idle up
- [ ] Idle left
- [ ] Idle right
- [ ] Walk down
- [ ] Walk up
- [ ] Walk left
- [ ] Walk right

## Shared Tiles / Objects

- [ ] Floors
- [ ] Walls
- [ ] Corners
- [ ] Doors
- [ ] Locked doors
- [ ] Unlocked doors
- [ ] Generic terminal
- [ ] Generic display
- [ ] Shared furniture
- [ ] Shared decorations
- [ ] Holographic effects

## Progression Assets

- [ ] Network Fragment
- [ ] Achievement badge frame
- [ ] Achievement icons
- [ ] Profile icon
- [ ] Codex icon
- [ ] Settings icon
- [ ] Mission icon
- [ ] Interaction icon
- [ ] Lock icon
- [ ] Completion icon

---

# 🌐 FINAL PLAYABLE ROOMS

## Central Hub

- [ ] Tile layout
- [ ] Network Core
- [ ] Mission Terminal entrance
- [ ] Developer Lab entrance
- [ ] Community Hall entrance
- [ ] Arcade entrance
- [ ] Collision
- [ ] Locked states
- [ ] Restoration visual states

## Mission Terminal

- [ ] Tile layout
- [ ] Mission Console
- [ ] Network Status Display
- [ ] Sector Map
- [ ] Exit
- [ ] Collision
- [ ] Interactions

## Developer Lab

- [ ] Tile layout
- [ ] Development Terminal
- [ ] Server Rack
- [ ] Workbench
- [ ] Hologram Core
- [ ] Diagnostic Panel
- [ ] Exit
- [ ] Collision
- [ ] Interactions

## Community Hall

- [ ] Tile layout
- [ ] Community Board
- [ ] Communication Terminal
- [ ] Main Display
- [ ] Lounge
- [ ] Resource Terminal
- [ ] Exit
- [ ] Collision
- [ ] Interactions

## Arcade

- [ ] Tile layout
- [ ] Main Arcade Machine
- [ ] Score Display
- [ ] Decorations
- [ ] Exit
- [ ] Collision
- [ ] Interactions

---

# 🖥️ INTERFACE

- [ ] Welcome Screen
- [ ] Initial Loading Screen
- [ ] Intro Story
- [ ] Player Registration
- [ ] Gameplay HUD
- [ ] Interaction Prompt
- [ ] Mission Overlay
- [ ] Dialogue Overlay
- [ ] Profile Overlay
- [ ] Codex Overlay
- [ ] Settings Overlay
- [ ] Sector Loading Screen
- [ ] Notifications
- [ ] Achievement Popup
- [ ] Level-Up Feedback
- [ ] Final Synchronization
- [ ] Ending
- [ ] Credits

---

# 🎯 STORY AND GAMEPLAY

- [ ] Mission 1 - Establish Connection
- [ ] Mission 2 - Activate Mission Terminal
- [ ] Mission 3 - Restore Developer Lab
- [ ] Mission 4 - Reconnect Community Hall
- [ ] Mission 5 - Reactivate Arcade
- [ ] Mission 6 - Recover Knowledge Archive
- [ ] Mission 7 - Prepare Core Synchronization
- [ ] Mission 8 - Restore GTV Network
- [ ] Network restoration
- [ ] Level progression
- [ ] Level 10 cap
- [ ] Network Fragments
- [ ] Sector unlocking
- [ ] Hub restoration states
- [ ] Ending unlock
- [ ] Post-game state

---

# 🕹️ ARCADE

- [ ] Finalize mini-game
- [ ] Build mini-game
- [ ] Add controls
- [ ] Add score / result
- [ ] Add retry
- [ ] Connect mission reward
- [ ] Connect XP
- [ ] Connect achievement

---

# ✨ POLISH

- [ ] Hologram CSS effects
- [ ] Pixel-art animations
- [ ] Scene fades
- [ ] Door effects
- [ ] Hub restoration effects
- [ ] Button effects
- [ ] Notifications
- [ ] Mission animation
- [ ] Achievement animation
- [ ] Ending animation
- [ ] Music
- [ ] SFX
- [ ] Audio balancing

---

# 📱 RESPONSIVE

- [ ] Desktop polish
- [ ] Canvas scaling
- [ ] Tablet support
- [ ] Basic mobile support
- [ ] Touch movement controls
- [ ] Touch interaction button
- [ ] Responsive overlays
- [ ] Text scaling

---

# 🧪 TESTING

## Core Gameplay

- [ ] Player movement
- [ ] Collision
- [ ] Interaction
- [ ] Doors
- [ ] Room transitions
- [ ] Asset loading
- [ ] Preloading
- [ ] Input locking during menus
- [ ] Input locking during transitions

## Progress

- [ ] Fresh-save playthrough
- [ ] Existing-save playthrough
- [ ] Refresh test
- [ ] Save/load test
- [ ] Reset test
- [ ] Mission test
- [ ] XP test
- [ ] Level cap test
- [ ] Achievement test
- [ ] Codex test
- [ ] Network restoration test

## Content

- [ ] Every room
- [ ] Locked sectors
- [ ] Arcade
- [ ] Settings
- [ ] Audio
- [ ] Ending
- [ ] Credits

## Platform

- [ ] Chrome
- [ ] Edge
- [ ] Firefox if practical
- [ ] Desktop resolutions
- [ ] Tablet
- [ ] Mobile basic support

## Final QA

- [ ] Fix critical bugs
- [ ] Fix major visual issues
- [ ] Full final playthrough
- [ ] Final QA review

---

# 🚀 RELEASE

- [ ] Complete asset sources
- [ ] Complete credits
- [ ] Complete README
- [ ] Prepare screenshots
- [ ] Production build
- [ ] Deploy GitHub Pages
- [ ] Test deployed build
- [ ] Version 1.0 release review
- [ ] Tag `v1.0.0`
- [ ] Final release commit
- [ ] Declare project complete 🎉

---

# 🏁 FINAL STATUS

```text
[ ] GTV DIGITAL WORLD v1.0.0 COMPLETE
```
