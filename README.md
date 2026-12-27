# CRUD-Project

A client-side product management system built with vanilla HTML, CSS, and JavaScript, using `localStorage` for data persistence.

**Live Demo:** https://shaaban-nasr.github.io/CRUD-Project/

## Features

- Create products with price, taxes, ads, discount, and category
- Automatic total price calculation with inline validation feedback
- Batch creation via the count field (1–99 cloned records)
- Update existing product records inline via the main form
- Delete individual products or clear all saved products safely
- Case-insensitive search by title or category
- XSS-safe DOM rendering using `textContent` and event delegation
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

- Rebuild as a modern **React + TypeScript + Vite** app with schema validation (`Zod`) and automated tests (`Vitest` / `Playwright`)
- Add a lightweight GitHub Actions CI workflow for linting and build checks

## License

This project is licensed under the [MIT License](LICENSE).
