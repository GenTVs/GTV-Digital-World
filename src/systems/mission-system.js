import { missions, fragments } from "../data/missions.js";
import { codex } from "../data/codex.js";

export function progress(explorer) {
	const completed = missions.slice(0, explorer.completed);
	const xp = completed.reduce((total, mission) => total + mission.xp, 0);
	return { xp, level: Math.min(10, 1 + Math.floor(xp / 100)), restoration: completed.at(-1)?.restoration ?? 0,
		achievements: completed.flatMap(mission => mission.achievement ? [mission.achievement] : []) };
}

export function archiveReady(explorer) {
	return codex.every(entry => explorer.read.includes(entry.id));
}

export function finishMission(explorer, number) {
	if (number !== explorer.completed + 1 || !missions[number - 1]) return false;
	const fragment = fragments.find(item => item.mission === number);
	if (fragment && !explorer.fragments.includes(fragment.id)) return false;
	if (number === 6 && !archiveReady(explorer)) return false;
	if (number >= 7 && !fragments.every(item => explorer.fragments.includes(item.id))) return false;
	explorer.completed = number;
	return true;
}
