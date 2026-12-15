import test from "node:test";
import assert from "node:assert/strict";
import { createExplorer, loadSave, saveExplorer, resetSave } from "../src/systems/save-system.js";
import { finishMission, progress } from "../src/systems/mission-system.js";
import { fragments, missions } from "../src/data/missions.js";
import { codex } from "../src/data/codex.js";
import { canEnter, rooms } from "../src/rooms/index.js";
import { loadRoom } from "../src/core/loader.js";
import { collidesWithObstacle } from "../src/systems/collision.js";

test("save lifecycle retains one explorer and preserves unrelated storage", () => {
	const data = new Map([["other-app", "untouched"]]);
	Object.defineProperty(globalThis, "localStorage", {
		configurable: true,
		value: {
			getItem: key => data.get(key) ?? null,
			setItem: (key, value) => data.set(key, value),
			removeItem: key => data.delete(key)
		}
	});

	try {
		assert.equal(loadSave().explorer, null);
		const explorer = createExplorer(" Nova ");
		explorer.completed = 4;
		explorer.repaired.push("arcade");
		explorer.volume.master = 0;
		assert.equal(saveExplorer(explorer), true);
		assert.deepEqual(loadSave().explorer, explorer);
		assert.equal(resetSave(), true);
		assert.equal(loadSave().explorer, null);
		assert.equal(data.get("other-app"), "untouched");

		data.set("gtv-digital-world", "{");
		assert.equal(loadSave().explorer, null);
		assert.ok(loadSave().warning);
		Object.defineProperty(globalThis, "localStorage", {
			configurable: true, get() { throw new Error("Storage blocked"); }
		});
		assert.ok(loadSave().warning);
		assert.equal(saveExplorer(explorer), false);
		assert.equal(resetSave(), false);
	} finally {
		delete globalThis.localStorage;
	}
});

test("missions award finite progression and enforce story prerequisites", () => {
	const explorer = createExplorer("Nova");
	assert.equal(finishMission(explorer, 2), false);
	for (const [index, mission] of missions.entries()) {
		const number = index + 1;
		const fragment = fragments.find(item => item.mission === number);
		const before = progress(explorer);
		if (fragment) {
			assert.equal(finishMission(explorer, number), false);
			explorer.fragments.push(fragment.id);
		}
		if (number === 6) {
			assert.equal(finishMission(explorer, number), false);
			explorer.read = codex.map(entry => entry.id);
		}
		assert.equal(finishMission(explorer, number), true);
		assert.equal(finishMission(explorer, number), false);
		assert.equal(progress(explorer).xp - before.xp, mission.xp);
		assert.equal(progress(explorer).restoration, mission.restoration);
	}
	const final = progress(explorer);
	assert.equal(final.level, 10);
	assert.equal(final.restoration, 100);
	assert.equal(final.xp, 900);
	assert.equal(final.achievements.length, 6);
	assert.equal(finishMission(explorer, 9), false);
});

test("sector loads are shared and door spawns are collision-free", async () => {
	assert.equal(Object.keys(rooms).length, 5);
	for (const [id, room] of Object.entries(rooms)) {
		const first = loadRoom(id);
		const second = loadRoom(id);
		assert.equal(await first, await second);
		if (room.required) {
			assert.equal(canEnter(id, room.required - 1), false);
			assert.equal(canEnter(id, room.required), true);
		}
		for (const door of room.interactables.filter(object => object.targetRoom)) {
			const target = await loadRoom(door.targetRoom);
			assert.equal(collidesWithObstacle({ width: 12, height: 12 }, target, door.targetX, door.targetY), false);
		}
	}
});
