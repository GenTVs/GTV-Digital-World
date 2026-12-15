import { door, fixture, room } from "./layout.js";

export const hub = room("Central Hub", "#142638", "#56c9ec", [
	{ x: 94, y: 54, width: 32, height: 12 }, { x: 194, y: 54, width: 32, height: 12 },
	{ x: 114, y: 126, width: 92, height: 10 }
], [
	fixture("core", "Access Core Terminal", 148, 35),
	door("Mission Terminal", "mission-terminal", 284, 78, 38, 84),
	door("Developer Lab", "developer-lab", 12, 78, 38, 84),
	door("Community Hall", "community-hall", 66, 143, 38, 84),
	door("Arcade", "arcade", 230, 143, 38, 84)
]);
