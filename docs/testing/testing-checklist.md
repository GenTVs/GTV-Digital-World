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

## Completion sprint

- Save/Profile foundation - build and module checks passed for registration data, save, load, reset, and malformed JSON. The browser walkthrough covers screen integration.
- Mission rules - module checks passed for all eight steps, prerequisite and duplicate rejection, XP 900, Level 10 and restoration 100%. Gameplay wiring follows.

## Version 1.0 browser walkthrough

Serve the production build as a static site under the repository path. Use a fresh browser profile for the first run.

1. Start, advance the intro, and register an explorer. Approach the Developer Lab entrance before restoring the relay and confirm access is denied.
2. Establish the connection at the Core Terminal. Enter Mission Terminal and activate the relay. Return through the same door.
3. In Developer Lab, try an incorrect answer at the Build Console, then choose JavaScript and recover the Development Fragment.
4. Reconnect Community Hall by choosing the shared message format, then recover its fragment.
5. Open Signal Match, choose a wrong symbol and retry. Match four signals, then collect the Arcade Fragment.
6. Open every recovered Codex entry and mark it read. Visit the Knowledge Archive in Mission Terminal and recover its fragment.
7. Return to the Hub. Install all fragments, start synchronization and restore the network. Open Credits, then return to the Hub. Check the profile for 8/8 missions, 900 XP, Level 10, 100% restoration, all fragments and five visited locations.
8. Re-enter Arcade after the ending and clear Signal Match again. Confirm it grants no additional story rewards.
9. Change master volume in Settings. Refresh and continue. Verify completed progress and the saved volume. Use Return to title and Continue within the same session.
10. Check that menus fit at phone and tablet widths. Hold a touch direction, release it, and use the on-screen Interact button near a fixture.
11. Open Reset Save. Cancel and confirm the explorer still exists. Delete the save, then verify Start Game returns and the save key is gone.

The Vite build uses relative paths and packages sector code separately. Browser-level smoke uses the same directory subpath structure as Pages.

### Local release results - 2026-12-14

- Node 24.8.0 and npm 11.6.0 passed clean install, the three Node regression tests, and the Vite production build.
- Chrome and Edge completed the production story under /GTV-Digital-World/ without an uncaught exception or a failed game asset request. Verified all five rooms, the lock before restoration, Codex review, Arcade failure/retry/success and post-game replay, the Level 10 profile, 100% restoration, credits and save reset.
- Both browsers resumed the completed save and retained its master volume. The title round trip preserved progress. Checked for horizontal overflow at 768 and 390 CSS pixels and verified touch movement at 390 pixels.
- Browser checks were headless. The live Pages workflow and deployed URL remain publication checks.

| Sprint milestone | Gate result |
|---|---|
| Save and Explorer Profile | Unit and browser checks passed for registration, save, resume, reset, malformed storage and unavailable storage. |
| Mission and reward systems | Unit and full-route checks passed for ordered missions, fragment and archive prerequisites, one-time rewards, Level 10 and restoration. |
| Rooms and loading | Five-room route passed in both browsers. Unit checks covered thresholds, shared loads and every door spawn. |
| Player-facing interfaces | Browser route exercised onboarding, HUD, encounter dialogue, Codex, settings, profile, ending and credits. |
| Mission interactions and Arcade | Full route covered every story objective, a wrong answer, Arcade retry and reward-free replay. |
| Synchronization and post-game | Browser route verified final restoration, credits, post-game sector access and continuation after refresh. |
| Presentation and controls | Verified local fonts, responsive frame, keyboard and emulated touch. Synthesized audio and independent volume controls ship with the game. |
| Release and freeze | Build, tests, relative paths, Pages workflow, README, attribution and release review are ready. The live publication check remains open. |

A follow-up Chrome run verified the full room fits a short desktop viewport after the layout adjustment. It exercised the actual touch Interact control at phone width and refreshed mid-story, then resumed at the next mission with the saved progress intact.
