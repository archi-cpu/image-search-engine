// -------------------------------------------------------
// Image Search Engine - script.js
// Uses the Unsplash public API (free, no key needed for demo)
// To use your own API key: https://unsplash.com/developers
// -------------------------------------------------------

const ACCESS_KEY = "YOUR_UNSPLASH_ACCESS_KEY"; // Replace with your free key
const API_URL = "https://api.unsplash.com/search/photos";

let currentQuery = "";
let currentPage = 1;
const perPage = 12;

// Allow searching by pressing Enter
document.getElementById("searchInput").addEventListener("keydown", function (e) {
  if (e.key === "Enter") searchImages();
});

function searchImages() {
  const query = document.getElementById("searchInput").value.trim();
  if (!query) return;

  currentQuery = query;
  currentPage = 1;
  document.getElementById("results").innerHTML = "";
  fetchImages();
}

function loadMore() {
  currentPage++;
  fetchImages();
}

async function fetchImages() {
  const resultsDiv = document.getElementById("results");
  const loadMoreDiv = document.getElementById("loadMore");

  // Show loading indicator
  if (currentPage === 1) {
    resultsDiv.innerHTML = `<p class="no-results">Loading...</p>`;
  }

  // Demo mode: show placeholder cards if no API key set
  if (ACCESS_KEY === "YOUR_UNSPLASH_ACCESS_KEY") {
    showDemoResults(currentQuery);
    return;
  }

  try {
    const response = await fetch(
      `${API_URL}?query=${encodeURIComponent(currentQuery)}&per_page=${perPage}&page=${currentPage}&client_id=${ACCESS_KEY}`
    );
    const data = await response.json();

    if (currentPage === 1) resultsDiv.innerHTML = "";

    if (!data.results || data.results.length === 0) {
      resultsDiv.innerHTML = `<p class="no-results">No images found for "<strong>${currentQuery}</strong>". Try another keyword.</p>`;
      loadMoreDiv.style.display = "none";
      return;
    }

    displayImages(data.results);
    loadMoreDiv.style.display = data.total_pages > currentPage ? "block" : "none";

  } catch (error) {
    resultsDiv.innerHTML = `<p class="no-results">Error fetching images. Check your API key or internet connection.</p>`;
  }
}

function displayImages(images) {
  const resultsDiv = document.getElementById("results");
  images.forEach(img => {
    const card = document.createElement("div");
    card.className = "image-card";
    card.innerHTML = `
      <img src="${img.urls.small}" alt="${img.alt_description || currentQuery}" loading="lazy"/>
      <div class="info">
        Photo by <span>${img.user.name}</span> on Unsplash
      </div>
    `;
    resultsDiv.appendChild(card);
  });
}

// Demo mode: shows placeholder images when no API key is configured
function showDemoResults(query) {
  const resultsDiv = document.getElementById("results");
  resultsDiv.innerHTML = "";

  const placeholders = Array.from({ length: 9 }, (_, i) => ({
    url: `https://picsum.photos/seed/${query}${i}/400/300`,
    label: `${query} - Image ${i + 1}`
  }));

  placeholders.forEach(p => {
    const card = document.createElement("div");
    card.className = "image-card";
    card.innerHTML = `
      <img src="${p.url}" alt="${p.label}" loading="lazy"/>
      <div class="info">Demo result for: <span>${query}</span></div>
    `;
    resultsDiv.appendChild(card);
  });

  document.getElementById("loadMore").style.display = "none";
}
