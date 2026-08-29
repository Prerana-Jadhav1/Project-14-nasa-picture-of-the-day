// ==========================================================
// NASA Picture of the Day
// ==========================================================

// TODO: Replace with your own free NASA API key from https://api.nasa.gov/
const API_KEY = "YOUR_NASA_API_KEY";

const searchForm = document.getElementById("search-form");
const searchInput = document.getElementById("search-input");
const errorMsg = document.getElementById("errorMsg");
const currentImageContainer = document.getElementById("current-image-container");
const searchHistoryList = document.getElementById("search-history");

const STORAGE_KEY = "apodSearches";

// ------------------------------------------------------------------
// Render the fetched APOD data into the "current-image-container"
// ------------------------------------------------------------------
function renderImage(data) {
  const mediaHtml =
    data.media_type === "video"
      ? `<iframe src="${data.url}" frameborder="0" allowfullscreen></iframe>`
      : `<img src="${data.url}" alt="${data.title}" />`;

  currentImageContainer.innerHTML = `
    ${mediaHtml}
    <h3>${data.title} (${data.date})</h3>
    <p>${data.explanation}</p>
  `;
}

function renderError(message) {
  currentImageContainer.innerHTML = `<p class="placeholder">${message}</p>`;
}

// ------------------------------------------------------------------
// Fetch APOD data for a given date (or current date if omitted)
// ------------------------------------------------------------------
async function fetchApod(date) {
  const url = `https://api.nasa.gov/planetary/apod?date=${date}&api_key=${API_KEY}`;
  const response = await fetch(url);
  if (!response.ok) {
    throw new Error("Failed to fetch data from NASA API");
  }
  return response.json();
}

// ------------------------------------------------------------------
// getCurrentImageOfTheDay(): runs on page load, shows today's picture
// ------------------------------------------------------------------
async function getCurrentImageOfTheDay() {
  const currentDate = new Date().toISOString().split("T")[0];
  try {
    const data = await fetchApod(currentDate);
    renderImage(data);
  } catch (error) {
    renderError("Could not load today's picture. Please try again later.");
  }
}

// ------------------------------------------------------------------
// saveSearch(): saves a date into the searches array in localStorage
// ------------------------------------------------------------------
function saveSearch(date) {
  const searches = JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];
  if (!searches.includes(date)) {
    searches.push(date);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(searches));
  }
}

// ------------------------------------------------------------------
// addSearchToHistory(): reads searches from localStorage and renders
// them as clickable list items in #search-history
// ------------------------------------------------------------------
function addSearchToHistory() {
  const searches = JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];
  searchHistoryList.innerHTML = "";

  searches.forEach((date) => {
    const li = document.createElement("li");
    li.textContent = date;
    li.addEventListener("click", async () => {
      errorMsg.textContent = "";
      try {
        const data = await fetchApod(date);
        renderImage(data);
      } catch (error) {
        errorMsg.textContent = `Could not fetch data for ${date}.`;
      }
    });
    searchHistoryList.appendChild(li);
  });
}

// ------------------------------------------------------------------
// getImageOfTheDay(): fetches data for the user-selected date,
// displays it, saves it to local storage, and updates search history
// ------------------------------------------------------------------
async function getImageOfTheDay(date) {
  errorMsg.textContent = "";
  try {
    const data = await fetchApod(date);
    renderImage(data);
    saveSearch(date);
    addSearchToHistory();
  } catch (error) {
    errorMsg.textContent = "Could not fetch data for the selected date. Please try again.";
  }
}

// ------------------------------------------------------------------
// Handle form submission
// ------------------------------------------------------------------
searchForm.addEventListener("submit", (e) => {
  e.preventDefault();
  const selectedDate = searchInput.value;

  if (!selectedDate) {
    errorMsg.textContent = "Please select a date.";
    return;
  }

  getImageOfTheDay(selectedDate);
});

// ------------------------------------------------------------------
// Initial load
// ------------------------------------------------------------------
getCurrentImageOfTheDay();
addSearchToHistory();
