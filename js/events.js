const eventCards = document.querySelectorAll(".event-card");
const searchInput = document.getElementById("searchInput");
const categoryFilter = document.getElementById("categoryFilter");
const noResults = document.getElementById("noResults");

function applyFilters(){
  const query = searchInput.value.trim().toLowerCase();
  const category = categoryFilter.value;
  let visibleCount = 0;

  eventCards.forEach(card => {
    const matchesTitle = card.dataset.title.toLowerCase().includes(query);
    const matchesCategory = !category || card.dataset.category === category;
    const isVisible = matchesTitle && matchesCategory;
    card.classList.toggle("hidden", !isVisible);
    if (isVisible) visibleCount++;
  });

  noResults.classList.toggle("hidden", visibleCount > 0);
}

searchInput.addEventListener("input", applyFilters);
categoryFilter.addEventListener("change", applyFilters);