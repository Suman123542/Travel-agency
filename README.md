# TravelPoint Travel Agency Website

Responsive multi-page travel agency website built with **HTML, CSS, and JavaScript** (no frameworks), following the requirements in `travel_agency_assignment_extracted.txt`.

## Pages

- `index.html` — Home
- `about.html` — About Us
- `destinations.html` — Destinations (search + filters)
- `packages.html` — Packages (pricing + quick “Book”)
- `contact.html` — Contact (form validation)

## Run locally

Open `index.html` in your browser.

## Add your own photos

Put your images inside `assets/images/real/` and keep the same filenames used by the website (so you don’t need to edit code).

Important: use only photos you have permission to use.

## Deploy (GitHub Pages)

- Push this folder to a GitHub repo.
- In GitHub: **Settings → Pages → Build and deployment**.
- Set **Source** to **Deploy from a branch**, then choose your default branch and root folder.

## File structure

- `css/styles.css` — global styles + responsive layout
- `js/main.js` — navbar + shared helpers
- `js/destinations.js` — destination search/filter
- `js/packages.js` — package “Book” handoff to Contact
- `js/contact.js` — form validation + success UI
- `assets/images/real/*` — photo placeholders (replace with real photos)
