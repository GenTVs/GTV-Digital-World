export function showCredits(panels, back) {
	panels.open("Credits", false);
	panels.paragraph("GTV Digital World · GenTVs");
	panels.paragraph("Original game artwork and effects drawn in Canvas and CSS. Music and sound effects synthesized in the browser.");
	panels.paragraph("Nunito · Nunito Project Authors. Dosis · Dosis Project Authors. Both use the SIL Open Font License 1.1.");
	panels.button("Back", back);
}
