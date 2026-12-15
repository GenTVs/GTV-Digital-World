# Version 1.0 release review

The game contains five playable locations, eight ordered missions, a single replayable Arcade game, and a finite restoration story. Mission rewards end at Level 10, 900 XP, and exactly 100% restoration. Saved explorers continue from Central Hub, with their recovered fragments, read Codex entries, volume settings, achievements and ending state preserved.

## Release checks

- [x] Clean npm ci with the lockfile.
- [x] npm test passed save lifecycle, mission rewards and room access/spawn regression checks.
- [x] npm run build generated the production bundle.
- [x] README, in-game credits, sources, and bundled font licenses present.
- [x] Version 1.0.0 package metadata and GitHub Pages workflow prepared.
- [ ] Publish the workflow from an authorized release revision and smoke-test the live URL.
- [ ] Record the published revision and release tag after the live smoke passes.

## Live Pages smoke

1. Open the workflow's environment URL in a fresh browser session. Confirm the title, buttons, styles and local fonts load under the repository path.
2. Start a temporary explorer, walk to the Core Terminal, establish the link, and enter Mission Terminal. Check for failed asset requests, including the lazily loaded sector module.
3. Refresh and use Continue. Confirm the same explorer and current mission return.
4. Reset the temporary save and confirm the title offers Start Game.

The release workflow is manual. Repository publication, tagging, and verification of the live site require the release owner. The Version 1.0 feature scope is frozen. Future changes are maintenance only.

## Local browser sign-off

Chrome and Edge passed the full playthrough against the production build at the repository subpath. The run covered an initial locked door, all eight missions, Level 10 and 100% restoration, Arcade retry and post-game replay, credits, existing-save continuation, persisted volume, touch movement and confirmed reset. See the [walkthrough and test record](testing-checklist.md).
