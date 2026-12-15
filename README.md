# GTV Digital World

A finite, desktop-first pixel-art browser adventure from GenTVs. Create a Digital Explorer, reconnect four sectors from Central Hub, and synchronize the GTV Network across eight story missions. The completed story opens every room for revisiting and the Arcade for replay.

## Run locally

Use Node.js 24.

```sh
npm ci
npm run dev
```

Run `npm test` for save, mission, and room checks. Use `npm run build` and `npm run preview` to verify the production game. Vite writes the static site to `dist/`.

## Play

- Move with WASD, the arrow keys, or the on-screen directional buttons on touch devices.
- Use E, Enter, or Interact near an object. Escape closes most gameplay panels.
- Follow the HUD objective. The mission journal tracks the full sequence and the Codex displays recovered knowledge.
- Progress auto-saves to this browser. Continue returns the explorer to Central Hub with story progress intact. Settings contains audio controls and a confirmed Reset Save action.

## Publish

Set the repository's Pages source to **GitHub Actions**, then manually run **Publish to GitHub Pages** on the release branch. The workflow installs locked dependencies, runs tests, builds `dist`, and publishes the artifact. The build uses relative paths for repository-subpath hosting. After publication, use the deployed smoke checklist in [release review](docs/testing/release-review.md). [GitHub Pages workflow documentation](https://docs.github.com/en/pages/getting-started-with-github-pages/using-custom-workflows-with-github-pages)

## Credits

See [credits](docs/references/Credits.md) and [asset sources](docs/references/asset-sources.md).
