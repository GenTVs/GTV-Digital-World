const keys = new Set();
const touchKeys = new Map();
const movementKeys = new Set(["w", "a", "s", "d", "arrowup", "arrowleft", "arrowdown", "arrowright"]);

export function setupInput(onInteract, canMove, directionButtons) {
	window.addEventListener("keydown", event => {
		if (!canMove() || event.altKey || event.ctrlKey || event.metaKey) return;
		const key = event.key.toLowerCase();
		if (movementKeys.has(key)) {
			event.preventDefault();
			keys.add(key);
		}
		if (!event.repeat && (key === "e" || (key === "enter" && !event.target.closest?.("button, input")))) {
			event.preventDefault();
			onInteract();
		}
	});
	window.addEventListener("keyup", event => keys.delete(event.key.toLowerCase()));
	window.addEventListener("blur", clearInput);
	document.addEventListener("visibilitychange", clearInput);

	for (const button of directionButtons) {
		button.addEventListener("pointerdown", event => {
			if (!canMove()) return;
			event.preventDefault();
			button.setPointerCapture(event.pointerId);
			touchKeys.set(event.pointerId, button.dataset.move);
		});
		for (const eventName of ["pointerup", "pointercancel", "lostpointercapture"]) {
			button.addEventListener(eventName, event => touchKeys.delete(event.pointerId));
		}
	}
}

export function clearInput() {
	keys.clear();
	touchKeys.clear();
}

export function getMovementDirection() {
	const active = new Set([...keys, ...touchKeys.values()]);
	const x = Number(active.has("d") || active.has("arrowright")) - Number(active.has("a") || active.has("arrowleft"));
	const y = Number(active.has("s") || active.has("arrowdown")) - Number(active.has("w") || active.has("arrowup"));
	const length = Math.hypot(x, y) || 1;
	return { x: x / length, y: y / length };
}
