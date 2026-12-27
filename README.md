# CRUD-Project

A client-side product management system built with vanilla HTML, CSS, and JavaScript, using `localStorage` for data persistence.

**Live Demo:** https://shaaban-nasr.github.io/CRUD-Project/

## Features

- Create products with price, taxes, ads, discount, and category
- Automatic total price calculation with visual validation feedback
- Batch creation via the count field
- Update existing product records inline via the main form
- Delete individual products or clear all saved products
- Search products by title or category
- Persist records in the browser using `localStorage`

## Tech Stack

- HTML5
- CSS3
- Vanilla JavaScript (ES6+)
- `localStorage` API
- GitHub Pages (deployment)

## Run Locally

```bash
git clone https://github.com/shaaban-nasr/CRUD-Project.git
cd CRUD-Project
```

Open `index.html` directly in your browser (or serve it with a local static server such as VS Code Live Server).

## Planned Improvements

- Fix form validation edge case when submitting empty fields in create mode
- Avoid `innerHTML` injection by escaping user input or using `textContent`
- Replace `localStorage.clear()` with `localStorage.removeItem('products')`
- Fix object reference cloning for bulk creation and deduplicate table rendering logic
- Replace duplicate button `id` attributes with classes / event delegation
- Rename `maine.js` to `main.js` and clean up debug `console.log` statements
- Rebuild as a modern **React + TypeScript + Vite** app with schema validation and automated tests

## License

This project is licensed under the [MIT License](LICENSE).
