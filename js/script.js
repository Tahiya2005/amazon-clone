console.log("JavaScript Connected Successfully!");

const themeButton = document.getElementById("theme-toggle");

const searchInput = document.querySelector(".search-input");

const productCards = document.querySelectorAll(".box");

const seeMoreLinks = document.querySelectorAll(".box-content p");

const heroMessage = document.getElementById("hero-message");

console.log(themeButton);

themeButton.addEventListener("click", function () {
  document.body.classList.toggle("dark-mode");

  if (document.body.classList.contains("dark-mode")) {
    themeButton.textContent = "☀️ Light";
  } else {
    themeButton.textContent = "🌙 Dark";
  }
});

searchInput.addEventListener("input", function () {
  const searchText = searchInput.value.toLowerCase();

  productCards.forEach(function (card) {
    const productName = card.dataset.name;

    if (productName.includes(searchText)) {
      card.style.display = "block";
    } else {
      card.style.display = "none";
    }
  });
});

seeMoreLinks.forEach(function (link) {
  link.addEventListener("click", function () {
    alert("Coming Soon!");
  });
});

const heroMessages = [
  "🔥 Flat 50% OFF on Best Sellers!",
  "⚡ Lightning Deals Ending Soon!",
  "🚚 Free Delivery on Eligible Orders!",
  "🎉 New Arrivals Just Dropped!",
  "💥 Shop Today's Biggest Discounts!",
];

const randomIndex = Math.floor(Math.random() * heroMessages.length);

heroMessage.textContent = heroMessages[randomIndex];
