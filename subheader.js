import { getFilteredData } from "./appUtils.js";
import renderCheckinGrid from "./checkinGrid.js";

const renderSubHeader = () => `<header class="subheader">
        <nav class="filters-nav" aria-label="Business filters">
            <label class="search-label" for="business-search">Search businesses</label>
            <input id="business-search" class="business-search" type="search" placeholder="Search names, categories, addresses, or cities" autocomplete="off">
            <div class="year-filter">
                <label class="filter-label" for="year-select">Filter by Year:</label>
                <div class="select-wrapper">
                    <select id="year-select">
                        <option value="">All Years</option>
                    </select>
                </div>
                <button class="reset-button" type="button">Reset Filters</button>
            </div>
        </nav>
    </header>`;

const initSubHeader = (years) => {
  const yearSelect = document.querySelector("#year-select");
  const searchInput = document.querySelector("#business-search");
  let searchDebounce;

  for (const year of [...years].sort((a, b) => b - a)) {
    yearSelect.appendChild(new Option(year, year));
  }

  const applyFilters = () => {
    renderCheckinGrid(getFilteredData({ year: yearSelect.value, query: searchInput.value }));
  };

  yearSelect.addEventListener("change", () => {
    clearTimeout(searchDebounce);
    applyFilters();
  });
  searchInput.addEventListener("input", () => {
    clearTimeout(searchDebounce);
    searchDebounce = setTimeout(applyFilters, 250);
  });
  document.querySelector(".reset-button").addEventListener("click", () => {
    clearTimeout(searchDebounce);
    yearSelect.value = "";
    searchInput.value = "";
    applyFilters();
  });
};

export { initSubHeader, renderSubHeader };
