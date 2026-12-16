# Maison Hearth Realty — Front-End Website

A clean, responsive real estate landing page built for the fictional Maison Hearth Realty brand. Designed around warm editorial storytelling, clear neighborhood and property highlights, fast mobile performance, and accessible inquiry interactions.

## Live Demo
[View Live Site](https://nexorawebsitecreation-gif.github.io/your-real-estate-repo/)

## Features
- **Editorial Visual Design:** Warm alabaster (`#f6f3ed`) palette, `Playfair Display` and `DM Sans` typography, custom monogram badge, and responsive layout across mobile and desktop viewports.
- **Accessible Navigation:** Skip-to-content link, ARIA-labeled mobile navigation drawer (`☰` / `×` toggle), automatic close on link selection, and `Escape`-key keyboard dismissal with focus restoration.
- **Curated Property & Brand Sections:** Featured home cards (Willow House, The Alder Residence, Juniper Cottage), brand philosophy pillars, neighborhood testimonial, and direct contact details.
- **Interactive Inquiry Form & Footer:** Browser-validated inquiry form (`#inquiry-form`) with topic dropdown (`Buying`, `Selling`, `Area info`, `General inquiry`), live status feedback (`#form-note`), and automatic current-year copyright updates.

## Project Files
- `index.html` — Semantic page structure, property showcase, brand story, testimonial, and inquiry form
- `styles.css` — Layout, typography, color tokens, responsive breakpoints, and motion preferences
- `script.js` — Accessible mobile navigation drawer, keyboard `Escape` handling, demo form feedback, and dynamic footer year

## Run Locally
Open `index.html` directly in a browser, or start a local static server from the project folder:

```bash
python3 -m http.server 8080
