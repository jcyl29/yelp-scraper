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

  for (const year of [...years].sort((a, b) => b - a)) {
    yearSelect.appendChild(new Option(year, year));
  }

  const applyFilters = () => {
    renderCheckinGrid(getFilteredData({ year: yearSelect.value, query: searchInput.value }));
  };

  yearSelect.addEventListener("change", applyFilters);
  searchInput.addEventListener("input", applyFilters);
  document.querySelector(".reset-button").addEventListener("click", () => {
    yearSelect.value = "";
    searchInput.value = "";
    applyFilters();
  });
};

export { initSubHeader, renderSubHeader };
