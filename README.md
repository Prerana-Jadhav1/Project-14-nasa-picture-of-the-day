# NASA Picture of the Day

## Project Overview

Displays NASA's "Astronomy Picture of the Day" (APOD). Shows today's image
on load, lets users pick a date to fetch a specific day's picture, and keeps
a clickable search history (persisted in `localStorage`) so past searches
can be revisited instantly.

## Setup: API Key Required

1. Go to https://api.nasa.gov/ and fill the simple sign-up form.
2. You'll receive an API key by email.
3. Open `script.js` and replace:
   ```javascript
   const API_KEY = "YOUR_NASA_API_KEY";
   ```
   with your actual key.

## Features

- **`getCurrentImageOfTheDay()`** – runs on page load, fetches and displays
  today's APOD (using `new Date().toISOString().split("T")[0]` for the
  current date).
- **`getImageOfTheDay(date)`** – fetches the APOD for a user-selected date,
  renders it, saves the date via `saveSearch()`, and refreshes the history
  list via `addSearchToHistory()`.
- **`saveSearch(date)`** – appends the date to an array stored in
  `localStorage` under `apodSearches` (skips duplicates).
- **`addSearchToHistory()`** – reads the saved dates array from
  `localStorage` and renders it as `<li>` items inside `#search-history`;
  clicking an item re-fetches and redisplays that date's picture.
- Handles both `image` and `video` media types returned by the API.
- Error handling: invalid/failed requests show a message in the image
  container or an inline error, without crashing the page.

## Files

```text
Project 16 - NASA Picture of the Day/
|-- index.html
|-- style.css
|-- script.js
`-- README.md
```

## How To Run

Open `index.html` in a browser (Live Server recommended so `fetch` isn't
blocked). Make sure your NASA API key is set in `script.js` first.

## Deployment

Host on GitHub Pages (or Netlify/Vercel) and share the live link, e.g.:

```text
https://<your-username>.github.io/<repo-name>/Project%2016%20-%20NASA%20Picture%20of%20the%20Day/
```
