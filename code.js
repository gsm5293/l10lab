window.addEventListener("DOMContentLoaded", registerEvents);

function registerEvents() {
	window.addEventListener("mousemove", shifty);
	console.log("yahoo");
}

// lotsa mdn
function shifty(event) {
	console.log("yippee");
	let imgs = document.getElementsByClassName("floaty");
	for(let i = 0; i < imgs.length; i++) {
		let moveness = window.getComputedStyle(imgs[i]).getPropertyValue("z-index") + 5;
		let xper = event.pageX / window.innerWidth;
		let yper = event.pageY / window.innerHeight;
		imgs[i].style.setProperty("transform", "translate(" + (0.05*moveness*(xper-0.5)) + "em," + (0.05*moveness*(yper - 0.5)) + "em)");
	}
}
