import { hub } from "./hub.js";

export const rooms = {
	hub,
	"mission-terminal": { name: "Mission Terminal", required: 0, load: () => import("./mission-terminal.js") },
	"developer-lab": { name: "Developer Lab", required: 2, load: () => import("./developer-lab.js") },
	"community-hall": { name: "Community Hall", required: 3, load: () => import("./community-hall.js") },
	arcade: { name: "Arcade", required: 4, load: () => import("./arcade.js") }
};

export function canEnter(roomId, completed) {
	const room = rooms[roomId];
	return Boolean(room && completed >= (room.required ?? 0));
}
