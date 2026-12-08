const drinkSearch = document.querySelector("#drink-search");
const chips = document.querySelectorAll(".menu-chips button");
const menuGroups = document.querySelectorAll(".menu-group");
const resultCount = document.querySelector("#menu-count");
const emptyMessage = document.querySelector("#menu-empty");
// Keep order buttons and size selectors out of the searchable drink descriptions.
const menuText = new Map(Array.from(document.querySelectorAll(".menu-item"),
  drink => [drink, drink.textContent.toLowerCase()]));

// A category link can preselect a chip. Unknown categories show the full menu.
const requested = new URLSearchParams(location.search).get("cat");
let category = Array.from(chips).some(chip => chip.dataset.filter === requested)
  ? requested : "all";

function filterMenu() {
  const query = drinkSearch.value.trim().toLowerCase();
  let count = 0;
  const visible = [];

  for (const chip of chips) {
    chip.setAttribute("aria-pressed", chip.dataset.filter === category);
  }
  for (const group of menuGroups) {
    const matchesCategory = category === "all" || group.dataset.category === category;
    let hasMatch = false;
    for (const drink of group.querySelectorAll(".menu-item")) {
      // Search the visible menu text, including flavor choices and dietary tags.
      drink.hidden = !(matchesCategory && menuText.get(drink).includes(query));
      if (!drink.hidden) {
        visible.push(drink);
        hasMatch = true;
        count++;
      }
    }
    group.hidden = !hasMatch;
  }
  resultCount.textContent = `Showing ${count} ${count === 1 ? "drink" : "drinks"}`;
  emptyMessage.hidden = count !== 0;
  if (window.gsap && visible.length) window.gsap.set(visible, { opacity: 1, y: 0 });
  if (window.ScrollTrigger) window.ScrollTrigger.refresh();
}

for (const chip of chips) {
  chip.addEventListener("click", () => {
    category = chip.dataset.filter;
    filterMenu();
  });
}
drinkSearch.addEventListener("input", filterMenu);
document.querySelector("#menu-controls").hidden = false;
filterMenu();
