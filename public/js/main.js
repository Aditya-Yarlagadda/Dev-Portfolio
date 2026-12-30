/** @type {(s: string) => HTMLElement} */
const $ = (s) => document.querySelector(s);
const page = document.documentElement;
let cursorX = 0,
	cursorY = 0;
let glowX = 0,
	glowY = 0;
var times = 0;

window.addEventListener("load", () => {
	const wide = window.matchMedia("(min-width: 750px)").matches;
	document.body.classList.add(wide ? "intro-wide" : "intro-narrow");
});

document.addEventListener("mousemove", (e) => {
	cursorX = e.clientX;
	cursorY = e.clientY;
});

function follow() {
	glowX += (cursorX - glowX) * 0.03;
	glowY += (cursorY - glowY) * 0.03;
	document.body.style.setProperty("--x", glowX + "px");
	document.body.style.setProperty("--y", glowY + "px");
	requestAnimationFrame(follow);
}

follow();

$(".dev-name").addEventListener("animationend", () => {
	times += 1;
	if (times === 3) {
		document.querySelectorAll(".hero h3 span").forEach((span) => {
			span.classList.add("reveal");
		});
	}
});
