const toggleMenu = document.querySelector(".toggleMenu");
const headerNav = document.querySelector(".headerNav ul");
// const transparent = document.querySelector(".transparent");

toggleMenu.addEventListener("click", () => {
  toggleMenu.classList.toggle("open");
  headerNav.classList.toggle("open");
  transparent.classList.toggle("open");
});
