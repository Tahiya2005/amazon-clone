const theme = document.querySelector("#theme-toggle");
const filter = document.querySelector("input");
const cards = document.querySelectorAll("article");
const result = document.querySelector('[role="status"]');

theme.addEventListener("click", () => {
  const dark = document.body.classList.toggle("dark");
  theme.textContent = dark ? "Light mode" : "Dark mode";
});

function filterCategories() {
  const query = filter.value.trim().toLowerCase();
  let count = 0;
  for (const card of cards) {
    card.hidden = !card.textContent.toLowerCase().includes(query);
    if (!card.hidden) count++;
  }
  result.textContent = count ? "Categories shown: " + count : "No matches. Try another category.";
}

filter.addEventListener("input", filterCategories);
filterCategories();
