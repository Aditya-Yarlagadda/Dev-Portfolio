/** @type {(s: string) => HTMLElement} */
const $ = (s) => document.querySelector(s);

const canHover = window.matchMedia("(hover: hover)").matches;
const saveData = navigator.connection && navigator.connection.saveData;

if (canHover) {
	const cards = document.querySelectorAll(".display");
	cards.forEach((card) => {
		const video = card.querySelector(".display-video");
		if (!video) return;
		// to see if it will interfere with the pause on video
		card.addEventListener("mouseenter", () => {
			if (video.dataset.state === "paused") return;
			video.play().catch(() => {});
		});

		card.addEventListener("mouseleave", () => {
			if (video.dataset.state === "paused") return;
			video.pause();
			video.currentTime = 0;
		});
	});
	if (!saveData) {
		window.addEventListener("load", () => {
			cards.forEach((card) => {
				const video = card.querySelector(".display-video");
				if (!video) return;

				video.preload = "auto";
				video.load();
			});
		});
	}
}

document.querySelectorAll(".video-toggle").forEach((toggle) => {
	toggle.addEventListener("click", () => {
		const toggleNum = toggle.dataset.video;
		const video = $(`.display-video[data-video = "${toggleNum}"]`);
		if (video.paused) {
			video.play();
			video.dataset.state = "unpaused";
			toggle.querySelector("img").setAttribute("src", "../assets/images/pause.svg");
			$(`.cover[data-video = "${toggleNum}"]`).classList.add("invisible");
		} else {
			video.pause();
			video.dataset.state = "paused";
			toggle.querySelector("img").setAttribute("src", "../assets/images/play.svg");
			$(`.cover[data-video = "${toggleNum}"]`).classList.remove("invisible");
		}
	});
});

let marlowbyVid = $('.display-video[data-video = "three"]')
marlowbyVid.defaultPlaybackRate = 1.5;
marlowbyVid.playbackRate = 1.5;