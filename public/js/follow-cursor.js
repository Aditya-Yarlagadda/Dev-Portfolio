const page = document.documentElement;
let cursorX = 0,
	cursorY = 0;
let glowX = 0,
	glowY = 0;
let running = false;

document.addEventListener("mousemove", (e) => {
	cursorX = e.clientX;
	cursorY = e.clientY;

	if (!running) {
		running = true;
		requestAnimationFrame(follow);
	}
});

document.addEventListener("mousemove", () => {
	$("body").style.setProperty("--opacity", 1);
}, {once:true})

function follow() {
	const dx = cursorX - glowX;
	const dy = cursorY - glowY;

	if (Math.abs(dx) < 0.5 && Math.abs(dy) < 0.5) {
		running = false;
		return;
	}

	glowX += (cursorX - glowX) * 0.03;
	glowY += (cursorY - glowY) * 0.03;
	document.body.style.setProperty("--x", glowX + "px");
	document.body.style.setProperty("--y", glowY + "px");
	requestAnimationFrame(follow);
}