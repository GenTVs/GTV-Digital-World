import { missions, fragments } from "../data/missions.js";
import { archiveReady, finishMission, progress } from "../systems/mission-system.js";
import { playArcade } from "./arcade.js";
import { showCredits } from "./credits.js";

const stations = {
	developer: {
		mission: 3, title: "Build Console",
		message: "The browser can see the page, but it cannot react. Which layer handles input and game rules?",
		choices: ["HTML", "CSS", "JavaScript"], answer: 2
	},
	community: {
		mission: 4, title: "Communications Relay",
		message: "Two stations can hear each other, but interpret the signal differently. What should they agree on?",
		choices: ["A shared message format", "Different formats", "A louder signal"], answer: 0
	}
};

export function createStory(explorer, panels, update, openCodex) {
	const { open, button, paragraph, close } = panels;
	const leave = () => button("Close", close);

	function complete(number, again = close) {
		const previousLevel = progress(explorer).level;
		if (!finishMission(explorer, number)) return;
		const mission = missions[number - 1];
		const level = progress(explorer).level;
		const rewards = [`+${mission.xp} XP`];
		if (level > previousLevel) rewards.push(`Level ${level}`);
		if (mission.achievement) rewards.push(`Achievement: ${mission.achievement}`);
		update(`Mission complete · ${mission.title} · ${rewards.join(" · ")}`);
		again();
	}

	function ending() {
		open("Network restored", false);
		paragraph(`${explorer.name}, every sector is back online. Central Hub is receiving signals from across the GTV Network.`);
		paragraph("Level 10 · Network restoration 100% · 8/8 missions complete");
		button("Credits", () => showCredits(panels, ending));
		button("Return to Central Hub", () => {
			explorer.endingSeen = true;
			update();
			close();
		});
	}

	function synchronize() {
		open("Final Synchronization", false);
		const sectors = ["Mission Terminal", "Developer Lab", "Community Hall", "Arcade", "Knowledge Archive"];
		for (const sector of sectors) paragraph(`${sector} · Connected`);
		paragraph("Core Network · Ready");
		button("Restore GTV Network", async () => {
			open("Synchronizing network", false);
			const status = paragraph("Core Network · Synchronizing");
			status.setAttribute("role", "status");
			const meter = document.createElement("progress");
			meter.setAttribute("aria-label", "Final synchronization");
			meter.max = sectors.length;
			meter.value = 0;
			panels.body.append(meter);
			const delay = matchMedia("(prefers-reduced-motion: reduce)").matches ? 0 : 220;
			for (const sector of sectors) {
				if (delay) await new Promise(resolve => setTimeout(resolve, delay));
				status.textContent = `${sector} · Synchronized`;
				meter.value++;
			}
			complete(8, ending);
		});
	}

	function core() {
		open("Core Terminal");
		switch (explorer.completed) {
			case 0:
				paragraph("Explorer detected. Establish a link so the Mission Relay can recognize your explorer.");
				button("Establish connection", () => complete(1));
				break;
			case 6:
				paragraph("The sectors are responding. Install the four recovered Network Fragments in the Core.");
				button("Install fragments", () => complete(7));
				break;
			case 7:
				paragraph("The Core is ready to connect all restored sectors.");
				button("Start synchronization", synchronize);
				break;
			case 8:
				paragraph("All sectors are online. You can revisit every room and replay the Arcade.");
				button("View ending", ending);
				break;
			default:
				paragraph(missions[explorer.completed].objective);
		}
		leave();
	}

	function repair(id, station) {
		open(station.title);
		if (explorer.repaired.includes(id) || explorer.completed >= station.mission) {
			paragraph("The relay is online.");
		} else if (explorer.completed === station.mission - 1) {
			paragraph(station.message);
			const feedback = paragraph("");
			feedback.setAttribute("role", "status");
			for (const [index, choice] of station.choices.entries()) {
				button(choice, () => {
					if (index !== station.answer) {
						feedback.textContent = "The signal is still offline. Try another option.";
						return;
					}
					explorer.repaired.push(id);
					update("Signal restored. Recover the fragment in this room.");
					repair(id, station);
				});
			}
		}
		leave();
	}

	function recover(id) {
		const fragment = fragments.find(item => item.id === id);
		open(fragment.title);
		if (explorer.fragments.includes(id)) {
			paragraph("This Network Fragment has been recovered.");
		} else if (id === "archive" && !archiveReady(explorer)) {
			paragraph("Read the recovered Codex entries to reconstruct the Archive fragment.");
			button("Open Codex", openCodex);
		} else if (id !== "archive" && !explorer.repaired.includes(id)) {
			paragraph("Restore this sector to release its Network Fragment.");
		} else if (explorer.completed === fragment.mission - 1) {
			paragraph("The Network Fragment is ready to recover.");
			button("Recover fragment", () => {
				explorer.fragments.push(id);
				complete(fragment.mission);
			});
		} else {
			paragraph(missions[explorer.completed]?.objective ?? "The network is online.");
		}
		leave();
	}

	function inspect(id) {
		if (id === "core") return core();
		if (id === "archive" || id.endsWith("-fragment")) return recover(id.replace(/-fragment$/, ""));
		if (id in stations) return repair(id, stations[id]);
		if (id === "arcade") return playArcade(panels, () => {
			open("Signal received");
			if (explorer.completed === 4 && !explorer.repaired.includes(id)) {
				explorer.repaired.push(id);
				update("Arcade signal verified. Recover its Network Fragment.");
				paragraph("The Arcade fragment is ready to recover.");
			} else {
				paragraph("All four signals matched.");
			}
			leave();
		});
		open("Mission Relay");
		if (explorer.completed === 1) {
			paragraph("Activate this relay to reconnect the Developer Lab entrance.");
			button("Activate relay", () => complete(2));
		} else {
			paragraph(missions[explorer.completed]?.objective ?? "All missions are complete.");
		}
		leave();
	}

	return { inspect, ending };
}
