import { missions, fragments } from "../data/missions.js";
import { codex } from "../data/codex.js";
import { progress } from "../systems/mission-system.js";

export function bindJournal(ui, explorer, panels, persist, canMove) {
	const { open, button, paragraph, body, close } = panels;
	const closeButton = () => button("Close", close);

	ui.missions.addEventListener("click", () => {
		if (!canMove()) return;
		open("Main Missions");
		const list = document.createElement("ol");
		for (const [index, mission] of missions.entries()) {
			const item = document.createElement("li");
			const status = index < explorer.completed ? "Complete" : index === explorer.completed ? "Active" : "Locked";
			item.textContent = `${mission.title} · ${status}`;
			list.append(item);
		}
		body.append(list);
		const current = missions[explorer.completed];
		if (current) paragraph(`${current.objective} Reward: ${current.xp} XP.`);
		closeButton();
	});

	ui.profile.addEventListener("click", () => {
		if (!canMove()) return;
		const stats = progress(explorer);
		open(explorer.name);
		paragraph(`Digital Explorer · Level ${stats.level} · ${stats.xp} XP`);
		paragraph(`Missions ${explorer.completed}/8 · Network ${stats.restoration}% · Locations ${explorer.visits.length}/5`);
		paragraph(`Fragments ${fragments.filter(item => explorer.fragments.includes(item.id)).length}/4 · Codex read ${codex.filter(entry => explorer.read.includes(entry.id)).length}/${codex.length}`);
		paragraph(stats.achievements.length ? `Achievements · ${stats.achievements.join(" · ")}` : "Achievements unlock as you restore the network.");
		closeButton();
	});

	function openCodex() {
		open("Codex");
		for (const category of new Set(codex.map(entry => entry.category))) {
			const heading = document.createElement("h3");
			heading.textContent = category;
			body.append(heading);
			for (const entry of codex.filter(entry => entry.category === category)) {
				if (explorer.completed < entry.unlocked) {
					paragraph(`${entry.title} · Locked`);
					continue;
				}
				button(`${entry.title}${explorer.read.includes(entry.id) ? " ✓" : ""}`, () => {
					open(entry.title);
					paragraph(entry.text);
					button("Mark as read", () => {
						if (!explorer.read.includes(entry.id)) {
							explorer.read.push(entry.id);
							if (!persist()) ui.notice.textContent = "Codex progress could not be saved in this browser.";
						}
						openCodex();
					});
					button("Back to Codex", openCodex);
				}, body);
			}
		}
		closeButton();
	}

	ui.codex.addEventListener("click", () => { if (canMove()) openCodex(); });
	return openCodex;
}
