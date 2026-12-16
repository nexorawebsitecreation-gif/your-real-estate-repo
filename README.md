# Maison Hearth Realty

A clean, responsive real estate landing page for the fictional Maison Hearth Realty brand. The page uses a warm editorial style, accessible navigation, property highlights, testimonials, and a browser-validated demo inquiry form.

## Live demo

[Open Maison Hearth Realty on GitHub Pages](https://nexorawebsitecreation-gif.github.io/your-real-estate-repo/)

> To publish the site, open **Settings → Pages** in this repository and set the build source to the `main` branch and `/ (root)`. The page will be available at the demo URL after GitHub Pages finishes deploying.

## Project files

- `index.html` — Semantic page structure, property listings, story, testimonials, and inquiry form.
- `styles.css` — Color system, typography, responsive layouts, and reduced-motion support.
- `script.js` — Mobile navigation behavior, demo form submission, and dynamic copyright year.

## Run locally

Open `index.html` directly in a browser, or start a local static server from the project folder:

```bash
python3 -m http.server 8080
```

Then visit <http://localhost:8080>.

## Interaction code

The contact form is intentionally a front-end demo. It relies on native required-field and email validation, shows a confirmation message, then clears the form. It does **not** send or store personal information. To receive real inquiries, connect the form to a service such as Formspree before using it in production.

```js
inquiryForm.addEventListener("submit", (event) => {
  event.preventDefault();
  formNote.textContent = "Thanks for reaching out! This demo form doesn't send or store your information.";
  inquiryForm.reset();
});
```

The full page source is kept in the three separate project files above so it is straightforward to edit and deploy. The site uses Google Fonts and Unsplash-hosted photography, so those assets require an internet connection.
