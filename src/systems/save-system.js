const key = "gtv-digital-world";
const version = 1;

export function createExplorer(name) {
	return { name: name.trim(), completed: 0, read: [], fragments: [], repaired: [], visits: ["hub"], endingSeen: false,
		volume: { master: 0.7, music: 0.45, sfx: 0.7 } };
}

export function loadSave() {
	try {
		const raw = globalThis.localStorage.getItem(key);
		if (raw === null) return { explorer: null };
		const { schema, explorer } = JSON.parse(raw);
		if (schema !== version || typeof explorer.name !== "string" || !explorer.name.trim() || explorer.name.length > 24) {
			throw new Error("Invalid explorer");
		}
		const defaults = createExplorer(explorer.name);
		return { explorer: {
			...defaults,
			completed: Number.isInteger(explorer.completed) ? Math.max(0, Math.min(8, explorer.completed)) : 0,
			read: Array.isArray(explorer.read) ? explorer.read.filter(id => typeof id === "string") : [],
			fragments: Array.isArray(explorer.fragments) ? explorer.fragments.filter(id => typeof id === "string") : [],
			visits: Array.isArray(explorer.visits) ? [...new Set(["hub", ...explorer.visits.filter(id => typeof id === "string")])] : defaults.visits,
			repaired: Array.isArray(explorer.repaired) ? explorer.repaired.filter(id => typeof id === "string") : [],
			endingSeen: explorer.endingSeen === true,
			volume: Object.fromEntries(Object.entries(defaults.volume).map(([channel, value]) => {
				const saved = explorer.volume?.[channel];
				return [channel, Number.isFinite(saved) ? Math.max(0, Math.min(1, saved)) : value];
			}))
		} };
	} catch {
		return { explorer: null, warning: "Saved progress could not be read. You can start a new explorer." };
	}
}

export function saveExplorer(explorer) {
	try {
		globalThis.localStorage.setItem(key, JSON.stringify({ schema: version, explorer }));
		return true;
	} catch {
		return false;
	}
}

export function resetSave() {
	try {
		globalThis.localStorage.removeItem(key);
		return true;
	} catch {
		return false;
	}
}
