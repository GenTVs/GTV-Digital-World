import { rooms } from "../rooms/index.js";

const pending = new Map();

export function isRoomLoaded(roomId) {
	return Boolean(rooms[roomId]?.walls);
}

export function loadRoom(roomId) {
	if (isRoomLoaded(roomId)) return Promise.resolve(rooms[roomId]);
	if (!pending.has(roomId)) {
		const room = rooms[roomId];
		pending.set(roomId, room.load().then(module => Object.assign(room, module.default))
			.finally(() => pending.delete(roomId)));
	}
	return pending.get(roomId);
}
