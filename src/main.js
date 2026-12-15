import "./styles/main.css";
import { startGame } from "./core/game.js";
import { createUI } from "./ui/ui.js";
import { mountExplorer } from "./ui/explorer.js";

const app = document.querySelector("#app");
const ui = createUI(app);
ui.loadingPanel.hidden = true;
const boot = document.createElement("p");
boot.setAttribute("role", "status");
boot.textContent = "Connecting to GTV Digital World…";
app.prepend(boot);
await Promise.race([
	Promise.allSettled([document.fonts.load("16px Nunito"), document.fonts.load("700 24px Dosis")]),
	new Promise(resolve => setTimeout(resolve, 800))
]);
boot.remove();
const explorerUI = mountExplorer(app, (explorer, persist, panels, sound) => {
	ui.shell.hidden = false;
	startGame(ui, explorer, persist, panels, sound);
}, () => { ui.shell.hidden = true; }, () => { ui.shell.hidden = false; });
ui.settings.addEventListener("click", () => {
	if (!ui.loadingPanel.hidden || ui.fadeOverlay.classList.contains("visible")) return;
	explorerUI.settings();
});
