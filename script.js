// Swiper Init
var swiper = new Swiper(".mySwiper", {
  navigation: {
    nextEl: ".swiper-button-next",
    prevEl: ".swiper-button-prev",
  },
});

// Mobile menu toggle
const hamburger = document.querySelector(".hamburger");
const navList = document.querySelector(".navlist");

hamburger.addEventListener("click", () => {
  navList.classList.toggle("active");
});

// Cart system
const cartValue = document.querySelector(".cart-value");
const addToCartButtons = document.querySelectorAll(".add-to-cart");

let cartCount = 0;
addToCartButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    cartCount++;
    cartValue.textContent = cartCount;
  });
});

// Smooth scroll
document.querySelectorAll("a[href^='#']").forEach(anchor => {
  anchor.addEventListener("click", function (e) {
    e.preventDefault();
    document.querySelector(this.getAttribute("href")).scrollIntoView({
      behavior: "smooth"
    });
  });
});
