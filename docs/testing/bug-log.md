# Release bug log

| Finding | Resolution |
|---|---|
| The build used root-only asset URLs. | Relative Vite base and a GitHub Pages workflow. The local smoke server serves the build under /GTV-Digital-World/. |
| Loading progress was a timer and preloading had no caller. | Sector modules load as independent chunks. The first eligible sector begins preloading after each unlock. Door transitions share any in-flight request and recover from loading failures. |
| Directional input could stay held after browser focus loss. | Clear movement on window blur, visibility changes, menus and transitions. Touch input releases on pointer cancellation and lost capture. |
| Main CSS listed local font families without loading them. | Defined Nunito and Dosis font faces and bundled their upstream license files. |
| Interact could ignore E after a menu restored focus to a button. | E works across gameplay focus targets. Enter still activates a focused button. |

See [release review](release-review.md) for the publication gate.
