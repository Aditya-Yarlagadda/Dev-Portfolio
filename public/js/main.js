/** @type {(s: string) => HTMLElement} */
const $ = (s) => document.querySelector(s);

$(".dev-name").addEventListener("animationend", () => {
	times += 1;
	if (times === 3) {
		document.querySelectorAll(".hero h3 span").forEach((span) => {
			span.classList.add("reveal");
		});
	}
});
