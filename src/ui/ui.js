export function createUI(app) {
	app.innerHTML = `
		<main class="game-shell" hidden>
			<header class="hud">
				<div><h1 id="room-name">Central Hub</h1><p id="explorer-name"></p></div>
				<div class="hud-progress"><p id="network"></p><progress aria-label="Network restoration" max="100" value="0"></progress></div>
				<nav aria-label="Game panels">
					<button id="missions">Missions</button><button id="profile">Profile</button>
					<button id="codex">Codex</button><button id="settings">Settings</button>
				</nav>
			</header>
			<p id="objective" class="objective"></p>
			<div class="game-frame">
				<canvas id="game-canvas" width="320" height="180" aria-label="Playable room"></canvas>
				<div id="interaction-prompt" class="interaction-prompt" hidden></div>
				<div id="fade-overlay" class="fade-overlay"></div>
				<section id="loading-panel" class="loading-panel" role="status" hidden>
					<p>Connecting to <span id="loading-room-name"></span>…</p>
				</section>
			</div>
			<div class="game-controls" aria-label="Room controls">
				<div class="direction-pad">
					<button data-move="arrowup" aria-label="Move up">↑</button>
					<button data-move="arrowleft" aria-label="Move left">←</button>
					<button data-move="arrowdown" aria-label="Move down">↓</button>
					<button data-move="arrowright" aria-label="Move right">→</button>
				</div>
				<button id="interact">Interact</button>
			</div>
			<p class="keyboard-help">WASD / arrows to move · E / Enter to interact · Esc to close</p>
			<p id="notice" class="notice" role="status"></p>
		</main>
	`;
	const get = id => app.querySelector(`#${id}`);
	return {
		shell: app.querySelector("main"), canvas: get("game-canvas"), roomName: get("room-name"),
		explorerName: get("explorer-name"), objective: get("objective"), network: get("network"),
		meter: app.querySelector("progress"), notice: get("notice"), interactionPrompt: get("interaction-prompt"),
		loadingPanel: get("loading-panel"), loadingRoomName: get("loading-room-name"), fadeOverlay: get("fade-overlay"),
		missions: get("missions"), profile: get("profile"), codex: get("codex"), settings: get("settings"),
		interact: get("interact"), directionButtons: app.querySelectorAll("[data-move]")
	};
}
