import { door, fixture, room } from "./layout.js";

export default room("Developer Lab", "#132e32", "#64e6a3", [
	{ x: 76, y: 39, width: 60, height: 22 }, { x: 194, y: 116, width: 90, height: 22 }
], [
	door("Central Hub", "hub", 10, 78, 38, 84),
	fixture("developer", "Inspect Build Console", 158, 82),
	fixture("developer-fragment", "Recover Development Fragment", 264, 54, "fragment")
]);
