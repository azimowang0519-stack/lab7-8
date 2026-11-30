// Lab 7: Campus Cafe page (index.html). Test after each step.
// If you use an AI tool, describe how you used it in a comment here.

// PART B: CHANGE THE PAGE
const pageTitle = document.querySelector("#pageTitle");
pageTitle.textContent = "Berry Corner Café";

const note = document.querySelector("#note");
const noteBtn = document.querySelector("#noteBtn");

noteBtn.addEventListener("click", () => {
  const isHidden = note.classList.toggle("d-none");
  noteBtn.textContent = isHidden ? "Show note" : "Hide note";
  noteBtn.setAttribute("aria-expanded", !isHidden);
});

const themeBtn = document.querySelector("#themeBtn");

themeBtn.addEventListener("click", () => {
  const root = document.documentElement;
  const goDark = root.getAttribute("data-bs-theme") !== "dark";
  root.setAttribute("data-bs-theme", goDark ? "dark" : "light");
  themeBtn.textContent = goDark ? "Light mode" : "Dark mode";
  themeBtn.setAttribute("aria-pressed", goDark);
});

// PART C: CARDS FROM THE ARRAY
const tourList = document.querySelector("#tourList");
const savedCount = document.querySelector("#savedCount");

const savedIds = [];

function priceLabel(price) {
  if (price === 0) {
    return "Free";
  } else if (price < 5) {
    return "Under $5";
  }
  return "$" + price;
}

function cardHTML(item) {
  const isSaved = savedIds.includes(item.id);
  return `
    <div class="col-12 md:col-6 lg:col-4">
      <div class="card h-100 menu-card">
        <div class="card-body d-flex flex-column">
          <img src="${item.image}" alt="" class="item-img">
          <h3 class="card-title">${item.title}</h3>
          <p class="item-note">${item.note}</p>
          <p class="item-meta">
            <span class="item-category">${item.category}</span>
            <span class="item-price">${priceLabel(item.price)}</span>
          </p>
          <button type="button" class="btn-solid theme-primary mt-auto save-btn${isSaved ? " is-saved" : ""}"
                  data-id="${item.id}" aria-pressed="${isSaved}">${isSaved ? "Saved" : "Save"}</button>
        </div>
      </div>
    </div>`;
}

tourList.addEventListener("click", event => {
  const btn = event.target.closest(".save-btn");
  if (!btn) return;

  const id = Number(btn.dataset.id);
  const isSaved = btn.classList.toggle("is-saved");
  btn.textContent = isSaved ? "Saved" : "Save";
  btn.setAttribute("aria-pressed", isSaved);

  if (isSaved) {
    savedIds.push(id);
  } else {
    savedIds.splice(savedIds.indexOf(id), 1);
  }
  savedCount.textContent = savedIds.length;
});

tourList.innerHTML = items.map(cardHTML).join("");

// PART D: FILTER AND SEARCH
let activeCategory = "All";
let query = "";
const count = document.querySelector("#count");

function renderItems(list) {
  if (list.length === 0) {
    tourList.innerHTML = `<p class="col-12 no-results">No items match your search. Try another word or category.</p>`;
  } else {
    tourList.innerHTML = list.map(cardHTML).join("");
  }
  count.textContent = `Showing ${list.length} of ${items.length} items`;
}

function update() {
  const shown = items.filter(item =>
    (activeCategory === "All" || item.category === activeCategory) &&
    (item.title + " " + item.note).toLowerCase().includes(query)
  );
  renderItems(shown);
}

update();

const filterButtons = document.querySelectorAll(".filter-btn");

filterButtons.forEach(btn => {
  const category = btn.dataset.category;
  const total = category === "All"
    ? items.length
    : items.filter(item => item.category === category).length;
  btn.textContent = `${category} (${total})`;
});

filterButtons.forEach(btn => {
  btn.addEventListener("click", () => {
    activeCategory = btn.dataset.category;
    filterButtons.forEach(b => {
      const isActive = b === btn;
      b.classList.toggle("is-active", isActive);
      b.setAttribute("aria-pressed", isActive);
    });
    update();
  });
});

const searchBox = document.querySelector("#searchBox");

searchBox.addEventListener("input", event => {
  query = event.target.value.trim().toLowerCase();
  update();
});

searchBox.addEventListener("keydown", event => {
  if (event.key === "Escape") {
    searchBox.value = "";
    query = "";
    update();
  }
});