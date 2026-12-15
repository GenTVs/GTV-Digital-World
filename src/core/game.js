import { setupInput, clearInput, getMovementDirection } from "./input.js";
import { state } from "./state.js";
import { player } from "../entities/player.js";
import { rooms, canEnter } from "../rooms/index.js";
import { collidesWithObstacle } from "../systems/collision.js";
import { getNearbyInteractable } from "../systems/interaction.js";
import { drawGame } from "../systems/renderer.js";
import { transitionToRoom } from "../systems/transition.js";
import { loadRoom } from "./loader.js";
import { missions } from "../data/missions.js";
import { progress } from "../systems/mission-system.js";
import { bindJournal } from "../ui/journal.js";
import { createStory } from "../ui/story.js";

export function startGame(ui, explorer, persist, panels, sound) {
	const ctx = ui.canvas.getContext("2d");
	ctx.imageSmoothingEnabled = false;
	const room = () => rooms[state.currentRoomId];
	const canMove = () => !panels.dialog.open && !state.transitionActive;
	const openCodex = bindJournal(ui, explorer, panels, persist, canMove);
	const story = createStory(explorer, panels, updateProgress, openCodex);
	let noticeTimeout;

	function notify(message, persistent = false) {
		clearTimeout(noticeTimeout);
		ui.notice.textContent = message;
		if (!persistent) noticeTimeout = setTimeout(() => { ui.notice.textContent = ""; }, 6000);
	}

	function updateProgress(message = "", save = true) {
		const stats = progress(explorer);
		ui.explorerName.textContent = `${explorer.name} · Level ${stats.level}`;
		ui.objective.textContent = missions[explorer.completed]?.objective ?? "Network restored. Explore any sector or replay the Arcade.";
		ui.network.textContent = `${stats.restoration}% restored`;
		ui.meter.value = stats.restoration;
		if (message) {
			notify(message);
			sound?.effect();
		}
		if (save && !persist()) notify(`${message} Progress could not be saved in this browser.`.trim(), true);
		const nextSector = Object.entries(rooms).find(([, entry]) => entry.required === explorer.completed);
		if (nextSector) loadRoom(nextSector[0]).catch(() => {});
	}

	async function handleInteraction() {
		if (!canMove()) return;
		const object = getNearbyInteractable(player, room());
		if (!object) return;
		clearInput();

		if (!object.targetRoom) {
			story.inspect(object.id);
			return;
		}

		if (!canEnter(object.targetRoom, explorer.completed)) {
			panels.open(`${object.label} locked`);
			panels.paragraph(missions[rooms[object.targetRoom].required - 1].objective);
			panels.button("Close", panels.close);
			return;
		}

		try {
			if (await transitionToRoom(object, ui)) {
				if (!explorer.visits.includes(state.currentRoomId)) {
					explorer.visits.push(state.currentRoomId);
					updateProgress();
				}
			}
		} catch {
			notify("This sector could not load. Try the entrance again.");
		}
	}

	function updatePlayer(deltaTime) {
		player.walking = false;
		if (!canMove()) return;
		const movement = getMovementDirection();
		if (!movement.x && !movement.y) return;
		player.facing = movement.x ? (movement.x > 0 ? "right" : "left") : (movement.y > 0 ? "down" : "up");
		const startX = player.x;
		const startY = player.y;
		const nextX = startX + movement.x * player.speed * deltaTime;
		const nextY = startY + movement.y * player.speed * deltaTime;
		if (!collidesWithObstacle(player, room(), nextX, startY)) player.x = nextX;
		if (!collidesWithObstacle(player, room(), player.x, nextY)) player.y = nextY;
		player.walking = player.x !== startX || player.y !== startY;
	}

	let lastTime = performance.now();
	function gameLoop(currentTime) {
		updatePlayer(Math.min((currentTime - lastTime) / 1000, 0.05));
		lastTime = currentTime;
		const object = canMove() && getNearbyInteractable(player, room());
		ui.interactionPrompt.hidden = !object;
		ui.interact.disabled = !object;
		if (object) {
			const locked = object.targetRoom && !canEnter(object.targetRoom, explorer.completed);
			const text = `${object.label}${locked ? " · Locked" : ""}`;
			if (ui.interactionPrompt.textContent !== text) ui.interactionPrompt.textContent = text;
		}
		drawGame(ctx, ui.canvas, room(), player, explorer, currentTime);
		requestAnimationFrame(gameLoop);
	}

	setupInput(handleInteraction, canMove, ui.directionButtons);
	ui.interact.addEventListener("click", handleInteraction);
	panels.onOpen = clearInput;
	updateProgress("", false);
	if (!persist()) ui.notice.textContent = "This browser could not save your progress.";
	if (explorer.completed === 8 && !explorer.endingSeen) story.ending();
	requestAnimationFrame(gameLoop);
}
