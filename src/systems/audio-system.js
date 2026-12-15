export function createAudio(volume) {
	let context;
	let master;
	let music;
	let effects;
	let beat = 0;
	const notes = [48, 55, 60, 55, 45, 52, 57, 52, 41, 48, 53, 48, 43, 50, 55, 50];

	function apply() {
		if (!context) return;
		master.gain.value = volume.master;
		music.gain.value = volume.music;
		effects.gain.value = volume.sfx;
	}

	function tone(destination, note, offset, duration, amplitude) {
		const start = context.currentTime + offset;
		const oscillator = context.createOscillator();
		const envelope = context.createGain();
		oscillator.type = "triangle";
		oscillator.frequency.value = 440 * 2 ** ((note - 69) / 12);
		envelope.gain.setValueAtTime(0, start);
		envelope.gain.linearRampToValueAtTime(amplitude, start + 0.03);
		envelope.gain.exponentialRampToValueAtTime(0.001, start + duration);
		oscillator.connect(envelope).connect(destination);
		oscillator.start(start);
		oscillator.stop(start + duration);
	}

	function start() {
		if (context) {
			context.resume().catch(() => {});
			return;
		}
		if (!globalThis.AudioContext) return;
		context = new AudioContext();
		master = context.createGain();
		music = context.createGain();
		effects = context.createGain();
		master.connect(context.destination);
		music.connect(master);
		effects.connect(master);
		apply();
		context.resume().catch(() => {});
		setInterval(() => {
			if (document.hidden || context.state !== "running" || !volume.master || !volume.music) return;
			tone(music, notes[beat++ % notes.length], 0, 0.76, 0.08);
		}, 480);
	}

	return {
		start, apply,
		pause: () => context?.suspend().catch(() => {}),
		effect() {
			if (context?.state !== "running") return;
			tone(effects, 67, 0, 0.15, 0.13);
			tone(effects, 74, 0.11, 0.22, 0.1);
		}
	};
}
