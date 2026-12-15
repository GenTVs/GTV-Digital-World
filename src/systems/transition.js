import { state } from "../core/state.js";
import { clearInput } from "../core/input.js";
import { isRoomLoaded, loadRoom } from "../core/loader.js";
import { player } from "../entities/player.js";
import { rooms } from "../rooms/index.js";

function waitForFade() {
	const duration = matchMedia("(prefers-reduced-motion: reduce)").matches ? 0 : 200;
	return new Promise(resolve => setTimeout(resolve, duration));
}

export async function transitionToRoom(door, ui) {
	if (state.transitionActive) return false;
	state.transitionActive = true;
	clearInput();
	ui.interactionPrompt.hidden = true;
	ui.fadeOverlay.classList.add("visible");

	try {
		await waitForFade();
		if (!isRoomLoaded(door.targetRoom)) {
			ui.loadingRoomName.textContent = rooms[door.targetRoom].name;
			ui.loadingPanel.hidden = false;
			await loadRoom(door.targetRoom);
		}
		state.currentRoomId = door.targetRoom;
		player.x = door.targetX;
		player.y = door.targetY;
		ui.roomName.textContent = rooms[state.currentRoomId].name;
		return true;
	} finally {
		ui.loadingPanel.hidden = true;
		ui.fadeOverlay.classList.remove("visible");
		await waitForFade();
		state.transitionActive = false;
	}
}
