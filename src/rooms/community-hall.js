import { door, fixture, room } from "./layout.js";

export default room("Community Hall", "#30253a", "#ed92d2", [
	{ x: 102, y: 43, width: 68, height: 25 }, { x: 102, y: 114, width: 68, height: 25 }
], [
	door("Central Hub", "hub", 10, 78, 65, 115),
	fixture("community", "Inspect Communications Relay", 195, 82),
	fixture("community-fragment", "Recover Community Fragment", 267, 82, "fragment")
]);
