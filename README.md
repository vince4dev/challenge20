# Frontend Mentor - Body Mass Index Calculator solution

This is a solution to the [Body Mass Index Calculator challenge on Frontend Mentor](https://www.frontendmentor.io/challenges/body-mass-index-calculator-brrBkfSz1T). Frontend Mentor challenges help you improve your coding skills by building realistic projects.

## Table of contents

- [Overview](#overview)
  - [The challenge](#the-challenge)
  - [Screenshot](#screenshot)
  - [Links](#links)
- [My process](#my-process)
  - [Built with](#built-with)
  - [What I learned](#what-i-learned)
- [Author](#author)

## Overview

### The challenge

Users should be able to:

- Select whether they want to use metric or imperial units
- Enter their height and weight
- See their BMI result, with their weight classification and healthy weight range
- View the optimal layout for the interface depending on their device's screen size
- See hover and focus states for all interactive elements on the page

### Screenshot

![](./assets/design/screen.jpg)

### Links

- Solution URL: [Solution](https://github.com/vince4dev/challenge20)
- Live Site URL: [Live site](https://vince4dev.github.io/challenge20/)

## My process

### Built with

- Semantic HTML5 markup
- CSS custom properties
- Flexbox
- CSS Grid
- Mobile-first workflow
- Javascript

### What I learned

- **Semantic HTML5** — using `<header>`, `<main>`, `<section>`, `<fieldset>`, and `<legend>` to build a well-structured, accessible page.
- **Accessibility (a11y)** — implementing `aria-label`, `aria-live="polite"`, `role="status"`, `aria-hidden`, and descriptive `alt` text so screen readers can navigate the app.
- **Custom form inputs** — replacing native `<input type="number">` with `<input type="text">` to remove spin buttons and fully control styling, combined with `novalidate` for custom validation.
- **CSS custom properties (variables)** — defining a design token system in `:root` for colors (`hsl()`), font sizes, spacing, and weights, ensuring consistency across the project.
- **BEM naming convention** — structuring class names as `block__element--modifier` (e.g., `.hero__calcul-title`, `.choice__custom`) for readable, maintainable CSS.
- **CSS Grid & Flexbox** — Grid for page layout (`.hero`, `.results`, `.cards`, `.tips`) and Flexbox for internal alignment (`.form__group`, `.card__title`).
- **The `:has()` selector** — showing and hiding the metric / imperial form sections purely in CSS based on which radio button is checked, with zero JavaScript.
- **`:focus-visible` for keyboard focus** — a custom focus ring that only appears for keyboard navigation, improving accessibility without sacrificing mouse UX.
- **`@font-face` with `font-display: swap`** — self-hosting the Inter font (woff2) and ensuring text remains visible during loading.
- **Mobile-first responsive design** — writing base styles for mobile, then using `@media (min-width: 768px)` and `@media (min-width: 1440px)` breakpoints to scale up.
- **Event delegation** — attaching a single `input` listener on `document.body` and using `e.target.matches()` to handle all dynamic input changes, rather than individual listeners per field.
- **Real-time input sanitization** — using regex (`/[^0-9.]/g`) to filter invalid characters and limiting decimal points, so only valid numbers reach the calculation logic.
- **Unit conversion & dynamic DOM updates** — converting between metric and imperial systems, computing BMI, and injecting results into the page via `innerHTML` on every keystroke.

### Useful resources

- [google-webfonts-helper](https://gwfh.mranftl.com/fonts) - This helped me find the font and integrate it into the project.
- [MDN](https://developer.mozilla.org/fr/) - Resources for Developers.

## Author

- Frontend Mentor - [@vince4dev](https://www.frontendmentor.io/profile/vince4dev)
