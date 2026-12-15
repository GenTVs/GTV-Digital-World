import { createExplorer, loadSave, resetSave, saveExplorer } from "../systems/save-system.js";
import { createAudio } from "../systems/audio-system.js";
import { showCredits } from "./credits.js";
import { createPanels } from "./panels.js";

export function mountExplorer(app, onPlay, onTitle, onResume) {
	const panels = createPanels(app);
	let { explorer, warning } = loadSave();
	let playing = false;
	const onGameplay = () => !app.querySelector(".game-shell").hidden;
	const volume = explorer?.volume ?? createExplorer("").volume;
	const sound = createAudio(volume);

	function persist() {
		warning = saveExplorer(explorer) ? "" : "Progress is available for this session. This browser could not save it.";
		return !warning;
	}

	function play() {
		panels.close();
		sound.start();
		if (playing) {
			onResume();
		} else {
			playing = true;
			onPlay(explorer, persist, panels, sound);
		}
	}

	function register() {
		panels.open("Create Digital Explorer", false);
		const form = document.createElement("form");
		const label = document.createElement("label");
		label.textContent = "Explorer name";
		const input = document.createElement("input");
		input.name = "explorer";
		input.required = true;
		input.maxLength = 24;
		input.autocomplete = "nickname";
		const submit = document.createElement("button");
		submit.textContent = "Enter Central Hub";
		label.append(input);
		form.append(label, submit);
		panels.body.append(form);
		input.addEventListener("input", () => input.setCustomValidity(""));
		form.addEventListener("submit", event => {
			event.preventDefault();
			if (!input.value.trim()) {
				input.setCustomValidity("Enter an explorer name.");
				input.reportValidity();
				return;
			}
			explorer = createExplorer(input.value);
			explorer.volume = volume;
			persist();
			play();
		});
		panels.button("Back", welcome);
		input.focus();
	}

	function reset() {
		panels.open("Reset saved game", !onGameplay());
		panels.paragraph("Delete this explorer and all saved progress from this browser?");
		panels.button("Keep save", settings);
		panels.button("Delete save", () => {
			if (!resetSave()) {
				panels.paragraph("The browser could not delete this save.");
				return;
			}
			location.reload();
		});
	}

	function settings() {
		const inGame = onGameplay();
		panels.open("Settings", inGame);
		if (warning) panels.paragraph(warning);
		for (const [channel, title] of [["master", "Master volume"], ["music", "Music volume"], ["sfx", "Sound effects volume"]]) {
			const label = document.createElement("label");
			label.textContent = title;
			const input = document.createElement("input");
			input.type = "range";
			input.min = "0";
			input.max = "100";
			input.value = String(Math.round(volume[channel] * 100));
			input.addEventListener("input", () => {
				volume[channel] = Number(input.value) / 100;
				sound.apply();
				if (explorer) persist();
			});
			label.append(input);
			panels.body.append(label);
		}
		panels.paragraph("Move with WASD, arrow keys, or the direction pad. Use E, Enter, or Interact at nearby fixtures.");
		if (explorer) panels.button("Reset save", reset);
		if (inGame) panels.button("Return to title", () => {
			sound.pause();
			onTitle();
			welcome();
		});
		panels.button(inGame ? "Close" : "Back", inGame ? panels.close : welcome);
	}

	function welcome() {
		panels.open("GTV Digital World", false);
		panels.paragraph(explorer ? `Welcome back, ${explorer.name}.` : "Become a Digital Explorer and bring the GTV Network back online.");
		if (warning) panels.paragraph(warning);
		panels.button(explorer ? "Continue" : "Start Game", explorer ? play : () => {
			panels.open("Connection detected", false);
			panels.paragraph("The Core Terminal is running on reserve power. The GTV Network is offline and its sectors have lost contact.");
			panels.paragraph("Register as a Digital Explorer. Start at the Core Terminal in Central Hub and find out which sectors can still respond.");
			panels.button("Continue", register);
		});
		panels.button("Settings", settings);
		panels.button("Credits", () => showCredits(panels, welcome));
	}

	welcome();
	return { settings };
}
