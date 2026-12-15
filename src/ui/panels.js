export function createPanels(app) {
	const dialog = document.createElement("dialog");
	dialog.className = "panel";
	dialog.setAttribute("aria-labelledby", "panel-title");
	const heading = document.createElement("h2");
	heading.id = "panel-title";
	const body = document.createElement("div");
	const actions = document.createElement("div");
	actions.className = "panel-actions";
	dialog.append(heading, body, actions);
	app.append(dialog);
	let dismissible = true;
	const panels = { dialog, body, open, button, paragraph, close: () => dialog.close() };
	dialog.addEventListener("cancel", event => { if (!dismissible) event.preventDefault(); });

	function button(label, action, parent = actions) {
		const control = document.createElement("button");
		control.type = "button";
		control.textContent = label;
		control.addEventListener("click", action);
		parent.append(control);
		return control;
	}

	function paragraph(value, parent = body) {
		const element = document.createElement("p");
		element.textContent = value;
		parent.append(element);
		return element;
	}

	function open(title, allowClose = true) {
		dismissible = allowClose;
		panels.onOpen?.();
		heading.textContent = title;
		body.replaceChildren();
		actions.replaceChildren();
		if (!dialog.open) dialog.showModal();
		heading.tabIndex = -1;
		heading.focus();
	}

	return panels;
}
