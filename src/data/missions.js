export const missions = [
	{ title: "Establish Connection", objective: "Connect at the Core Terminal in Central Hub.", xp: 100, restoration: 10, achievement: "First Connection" },
	{ title: "Activate Mission Terminal", objective: "Enter Mission Terminal and activate its relay.", xp: 100, restoration: 20 },
	{ title: "Restore Developer Lab", objective: "Repair the build console in Developer Lab, then recover its fragment.", xp: 150, restoration: 35, achievement: "Developer Explorer" },
	{ title: "Reconnect Community Hall", objective: "Reconnect the Community Hall relay, then recover its fragment.", xp: 150, restoration: 50, achievement: "Community Explorer" },
	{ title: "Reactivate Arcade", objective: "Clear Signal Match in the Arcade, then recover its fragment.", xp: 100, restoration: 65, achievement: "Arcade Restored" },
	{ title: "Recover Knowledge Archive", objective: "Read the recovered Codex entries, then recover the Archive fragment in Mission Terminal.", xp: 100, restoration: 80, achievement: "Archivist" },
	{ title: "Prepare Core Synchronization", objective: "Bring all four fragments to the Core Terminal and install them.", xp: 100, restoration: 90 },
	{ title: "Restore GTV Network", objective: "Start final synchronization at the Core Terminal.", xp: 100, restoration: 100, achievement: "Digital Explorer" }
];

export const fragments = [
	{ id: "developer", mission: 3, title: "Development fragment" },
	{ id: "community", mission: 4, title: "Community fragment" },
	{ id: "arcade", mission: 5, title: "Arcade fragment" },
	{ id: "archive", mission: 6, title: "Archive fragment" }
];
