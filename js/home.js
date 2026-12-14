const parents = document.querySelectorAll(".parent");

document.addEventListener("click", (e) => {
	const theClickedParent = e.target.closest(".parent > a")?.parentElement;

	parents.forEach((parent) => {
		parent === theClickedParent ? "" : parent.classList.remove("open");
	});

	e.target.closest(".parent > a")?.parentElement.classList.toggle("open");
});
