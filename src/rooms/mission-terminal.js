import { door, fixture, room } from "./layout.js";

export default room("Mission Terminal", "#19283b", "#6cdfff", [
	{ x: 88, y: 38, width: 115, height: 12 }, { x: 88, y: 132, width: 115, height: 12 }
], [
	door("Central Hub", "hub", 10, 78, 258, 84),
	fixture("relay", "Access Mission Relay", 152, 81),
	fixture("archive", "Open Knowledge Archive", 250, 82, "archive")
]);
