const signals = ["▲", "●", "■"];
const rounds = 4;

export function playArcade(panels, onWin) {
	let round = 0;
	let previous = -1;

	function draw() {
		const target = (previous + 1 + Math.floor(Math.random() * 2)) % signals.length;
		previous = target;
		panels.open("Signal Match");
		panels.paragraph(`Signal ${round + 1} of ${rounds}`);
		const prompt = panels.paragraph(`Send back ${signals[target]}`);
		prompt.className = "signal";
		for (const [index, symbol] of signals.entries()) {
			panels.button(symbol, () => {
				if (index !== target) {
					panels.open("Signal lost");
					panels.paragraph("The receiver got a different signal. Start a fresh transmission when ready.");
					panels.button("Retry", () => playArcade(panels, onWin));
					panels.button("Leave", panels.close);
				} else if (++round === rounds) {
					onWin();
				} else {
					draw();
				}
			});
		}
		panels.button("Leave", panels.close);
	}

	draw();
}
