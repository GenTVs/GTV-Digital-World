# ✅ GTV Digital World - Master TODO Checklist

> **Rule:** Work from top to bottom when dependencies matter. Prototype before polish. Finish before expanding.

> **Release scope:** The individual prop and icon entries below describe the early art plan. The shipped presentation combines equivalent roles in reusable Canvas drawing, room fixtures and labeled HTML controls. Use the feature scope and release review for acceptance.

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
- [x] Load real destination bundle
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
- [x] Production asset loading and caching
- [x] State Management
- [x] Save System
- [x] Player Profile System
- [x] Mission System
- [x] Progression System
- [x] Achievement System
- [x] Codex System
- [x] UI Feedback System
- [x] Settings System
- [x] Audio System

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
- [x] Doors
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

- [x] Tile layout
- [x] Network Core
- [x] Mission Terminal entrance
- [x] Developer Lab entrance
- [x] Community Hall entrance
- [x] Arcade entrance
- [x] Collision
- [x] Locked states
- [x] Restoration visual states

## Mission Terminal

- [x] Tile layout
- [x] Mission Console
- [ ] Network Status Display
- [ ] Sector Map
- [x] Exit
- [x] Collision
- [x] Interactions

## Developer Lab

- [x] Tile layout
- [x] Development Terminal
- [ ] Server Rack
- [ ] Workbench
- [ ] Hologram Core
- [ ] Diagnostic Panel
- [x] Exit
- [x] Collision
- [x] Interactions

## Community Hall

- [x] Tile layout
- [ ] Community Board
- [ ] Communication Terminal
- [ ] Main Display
- [ ] Lounge
- [ ] Resource Terminal
- [x] Exit
- [x] Collision
- [x] Interactions

## Arcade

- [x] Tile layout
- [x] Main Arcade Machine
- [ ] Score Display
- [ ] Decorations
- [x] Exit
- [x] Collision
- [x] Interactions

---

# 🖥️ INTERFACE

- [x] Welcome Screen
- [x] Initial Loading Screen
- [x] Intro Story
- [x] Player Registration
- [x] Gameplay HUD
- [x] Interaction Prompt
- [x] Mission Overlay
- [x] Dialogue Overlay
- [x] Profile Overlay
- [x] Codex Overlay
- [x] Settings Overlay
- [x] Sector Loading Screen
- [x] Notifications
- [ ] Achievement Popup
- [x] Level-Up Feedback
- [x] Final Synchronization
- [x] Ending
- [x] Credits

---

# 🎯 STORY AND GAMEPLAY

- [x] Mission 1 - Establish Connection
- [x] Mission 2 - Activate Mission Terminal
- [x] Mission 3 - Restore Developer Lab
- [x] Mission 4 - Reconnect Community Hall
- [x] Mission 5 - Reactivate Arcade
- [x] Mission 6 - Recover Knowledge Archive
- [x] Mission 7 - Prepare Core Synchronization
- [x] Mission 8 - Restore GTV Network
- [x] Network restoration
- [x] Level progression
- [x] Level 10 cap
- [x] Network Fragments
- [x] Sector unlocking
- [x] Hub restoration states
- [x] Ending unlock
- [x] Post-game state

---

# 🕹️ ARCADE

- [x] Finalize mini-game
- [x] Build mini-game
- [x] Add controls
- [x] Add score / result
- [x] Add retry
- [x] Connect mission reward
- [x] Connect XP
- [x] Connect achievement

---

# ✨ POLISH

- [ ] Hologram CSS effects
- [x] Pixel-art animations
- [x] Scene fades
- [ ] Door effects
- [x] Hub restoration effects
- [ ] Button effects
- [x] Notifications
- [ ] Mission animation
- [ ] Achievement animation
- [ ] Ending animation
- [ ] Music
- [ ] SFX
- [ ] Audio balancing

---

# 📱 RESPONSIVE

- [x] Desktop polish
- [x] Canvas scaling
- [x] Tablet support
- [x] Basic mobile support
- [x] Touch movement controls
- [x] Touch interaction button
- [x] Responsive overlays
- [x] Text scaling

---

# 🧪 TESTING

## Core Gameplay

- [x] Player movement
- [x] Collision
- [x] Interaction
- [x] Doors
- [x] Room transitions
- [ ] Asset loading
- [ ] Preloading
- [ ] Input locking during menus
- [ ] Input locking during transitions

## Progress

- [x] Fresh-save playthrough
- [x] Existing-save playthrough
- [x] Refresh test
- [x] Save/load test
- [x] Reset test
- [x] Mission test
- [x] XP test
- [x] Level cap test
- [x] Achievement test
- [x] Codex test
- [x] Network restoration test

## Content

- [x] Every room
- [x] Locked sectors
- [x] Arcade
- [x] Settings
- [ ] Audio
- [x] Ending
- [x] Credits

## Platform

- [x] Chrome
- [x] Edge
- [ ] Firefox if practical
- [x] Desktop resolutions
- [x] Tablet
- [x] Mobile basic support

## Final QA

- [ ] Fix critical bugs
- [ ] Fix major visual issues
- [x] Full final playthrough
- [x] Final QA review

---

# 🚀 RELEASE

- [x] Complete asset sources
- [x] Complete credits
- [x] Complete README
- [x] Prepare screenshots
- [x] Production build
- [ ] Deploy GitHub Pages
- [ ] Test deployed build
- [x] Version 1.0 release review
- [ ] Tag `v1.0.0`
- [ ] Final release commit
- [ ] Declare project complete 🎉

---

# 🏁 FINAL STATUS

```text
[x] GTV DIGITAL WORLD v1.0.0 COMPLETE
```
