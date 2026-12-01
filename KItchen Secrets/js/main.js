// Kitchen Secrets: site-wide behavior

// Mobile menu
const toggle = document.querySelector(".nav-toggle");
const menu = document.querySelector(".nav-menu");
if (toggle && menu) {
  toggle.addEventListener("click", () => {
    const open = menu.classList.toggle("is-open");
    toggle.setAttribute("aria-expanded", open);
    toggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    toggle.innerHTML = open ? '<i class="fa-solid fa-xmark"></i>' : '<i class="fa-solid fa-bars"></i>';
  });
}

// All-recipes page: search box + cuisine filter
const grid = document.getElementById("recipe-grid");
if (grid) {
  const input = document.getElementById("recipe-search");
  const chips = document.querySelectorAll(".chip[data-filter]");
  const count = document.getElementById("result-count");
  const empty = document.getElementById("no-results");
  const cards = grid.querySelectorAll(".recipe-card");
  let cuisine = "all";

  const params = new URLSearchParams(location.search);
  input.value = params.get("q") || "";
  const navInput = document.querySelector('.nav-search input[name="q"]');
  if (navInput) navInput.value = input.value;

  function apply() {
    const words = input.value.toLowerCase().trim().split(/\s+/).filter(Boolean);
    let shown = 0;
    cards.forEach((card) => {
      const okCuisine =
        cuisine === "all" ||
        (cuisine === "dessert" ? card.dataset.type === "dessert" : card.dataset.cuisine === cuisine);
      const okText = words.every((w) => card.dataset.search.includes(w));
      card.hidden = !(okCuisine && okText);
      if (!card.hidden) shown++;
    });
    count.textContent = `Showing ${shown} of ${cards.length} recipes`;
    empty.hidden = shown !== 0;
  }

  chips.forEach((chip) =>
    chip.addEventListener("click", () => {
      chips.forEach((c) => c.classList.remove("is-active"));
      chip.classList.add("is-active");
      cuisine = chip.dataset.filter;
      apply();
    })
  );
  input.addEventListener("input", apply);
  apply();
}
