/** @type {(s: string) => HTMLElement} */
const $ = (s) => document.querySelector(s);
let times = 0;

$(".dev-name").addEventListener("animationend", () => {
	times += 1;
	if (times === 3) {
		document.querySelectorAll(".hero h3 span").forEach((span) => {
			span.classList.add("reveal");
		});
	}
});

window.addEventListener("load", () => {
	const wide = window.matchMedia("(min-width: 750px)").matches;
	document.body.classList.add(wide ? "intro-wide" : "intro-narrow");
});
