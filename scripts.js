const hamburger = document.querySelector(".hamburger");
const close = document.querySelector(".close");
const mobileNav = document.querySelector(".mobile-nav");

hamburger.addEventListener("click", () => {
  hamburger.style.display = "none";
  close.style.display = "block";

  mobileNav.classList.add("active");
});

close.addEventListener("click", () => {
  close.style.display = "none";
  hamburger.style.display = "block";

  mobileNav.classList.remove("active");
});
