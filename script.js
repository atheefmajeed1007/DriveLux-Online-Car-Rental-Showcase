const buttons = document.querySelectorAll(".filter-btn");
const cards = document.querySelectorAll(".car-card");

buttons.forEach(function (button) {
  button.addEventListener("click", function () {

    buttons.forEach(function (b) {
      b.classList.remove("active");
    });
    button.classList.add("active");

    const filter = button.dataset.filter;

    cards.forEach(function (card) {
      if (filter === "all" || card.dataset.type === filter) {
        card.style.display = "block";
      } else {
        card.style.display = "none";
      }
    });

  });
});

const menuBtn = document.querySelector(".menu-btn");
const nav = document.querySelector("nav");

menuBtn.addEventListener("click", function () {
  nav.classList.toggle("open");
});