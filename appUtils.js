export function formatDate(dateString) {
  return new Date(dateString).toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
}

export function getFilteredData(filter) {
  const { year, query = "" } = filter;
  const unfilteredData = JSON.parse(localStorage.getItem("data"));
  const terms = query.trim().toLocaleLowerCase().split(/\s+/).filter(Boolean);

  return unfilteredData.filter((business) => {
    const matchesYear = !year ||
      new Date(business.lastCheckInDate).getFullYear().toString() === year;
    const searchableText = [
      business.name,
      ...(business.categories || []),
      business.addressLine1,
      business.city,
    ].filter(Boolean).join(" ").toLocaleLowerCase();
    const matchesQuery = terms.every((term) => searchableText.includes(term));
    return matchesYear && matchesQuery;
  });
}

export function getGoogleMapsSearchUrl({ addressLine, city, zipCode }) {
  const address = `${addressLine} ${city} ${zipCode}`.trim().replace(/\s+/g, "+"); // Replace spaces with "+"
  return `https://www.google.com/maps/search/?api=1&query=${address}`;
}
