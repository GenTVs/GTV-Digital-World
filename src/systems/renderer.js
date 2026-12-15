import { canEnter } from "../rooms/index.js";

export function drawGame(ctx, canvas, room, player, explorer, time) {
	function rect(color, x, y, width, height) {
		ctx.fillStyle = color;
		ctx.fillRect(x, y, width, height);
	}

	const restored = explorer.completed === 8;
	const accent = restored && room.name === "Central Hub" ? "#86fba6" : room.accent;
	rect(room.floorColor, 0, 0, canvas.width, canvas.height);

	for (let y = 8; y < 172; y += 12) {
		for (let x = 8; x < 312; x += 16) {
			rect((x + y) % 5 ? "#ffffff08" : "#ffffff14", x, y, 15, 11);
		}
	}
	rect("#07152155", 13, 73, 294, 35);
	rect(accent, 14, 74, 292, 1);
	rect(accent, 14, 106, 292, 1);

	for (const wall of room.walls) {
		rect("#071521", wall.x, wall.y, wall.width, wall.height);
		rect("#385169", wall.x, wall.y, wall.width, 3);
		if (wall.height > 8 && wall.width > 12) rect(accent, wall.x + 4, wall.y + 5, wall.width - 8, 2);
	}

	for (const object of room.interactables) {
		const { x, y, width, height, type, id } = object;
		const lit = type !== "door" || canEnter(object.targetRoom, explorer.completed);
		const collected = type === "fragment" && explorer.fragments.includes(id.replace(/-fragment$/, ""));
		const ready = type !== "fragment" || explorer.repaired.includes(id.replace(/-fragment$/, ""));
		rect("#071521", x, y + 3, width, height);
		rect("#334b65", x, y, width, height - 2);
		rect(lit ? accent : "#835565", x + 2, y + 2, width - 4, 2);
		rect("#122130", x + 4, y + 5, width - 8, height - 9);
		if (!collected && ready) {
			rect(lit ? accent : "#bd6b71", x + 8, y + 8, 8, 3);
			rect(lit ? "#f0ffff" : "#bd6b71", x + 11, y + 6, 2, 7);
		}
	}

	const x = Math.round(player.x);
	const y = Math.round(player.y);
	const step = player.walking ? Math.floor(time / 105) % 2 : 0;
	rect("#07152199", x, y + 10, 12, 4);
	rect("#16213b", x + 2, y + 9, 3, 3 + step);
	rect("#16213b", x + 7, y + 9, 3, 4 - step);
	rect("#e67b39", x + 2, y + 4, 8, 6);
	rect("#ffc578", x + 3, y, 6, 6);
	if (player.facing !== "up") {
		const visor = player.facing === "left" ? 2 : player.facing === "right" ? 6 : 4;
		rect("#21314c", x + visor, y + 2, 4, 2);
	}
}
