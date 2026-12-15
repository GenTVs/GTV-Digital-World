import { door, fixture, room } from "./layout.js";

export default room("Arcade", "#2e2232", "#ffae69", [
	{ x: 90, y: 38, width: 24, height: 24 }, { x: 136, y: 38, width: 24, height: 24 },
	{ x: 182, y: 38, width: 24, height: 24 }, { x: 126, y: 130, width: 110, height: 12 }
], [
	door("Central Hub", "hub", 10, 78, 230, 115),
	fixture("arcade", "Play Signal Match", 176, 81),
	fixture("arcade-fragment", "Recover Arcade Fragment", 263, 81, "fragment")
]);
