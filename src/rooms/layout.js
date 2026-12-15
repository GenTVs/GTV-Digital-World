const boundaries = [
	{ x: 0, y: 0, width: 320, height: 8 }, { x: 0, y: 172, width: 320, height: 8 },
	{ x: 0, y: 0, width: 8, height: 180 }, { x: 312, y: 0, width: 8, height: 180 }
];

export function fixture(id, label, x, y, type = "terminal") {
	return { id, label, x, y, type, width: 24, height: 18, interactionRange: 12, solid: true };
}

export function door(label, targetRoom, x, y, targetX, targetY) {
	return { type: "door", label, targetRoom, x, y, targetX, targetY, width: 24, height: 24, interactionRange: 10 };
}

export function room(name, floorColor, accent, walls, interactables) {
	return { name, floorColor, accent, walls: [...boundaries, ...walls], interactables };
}
