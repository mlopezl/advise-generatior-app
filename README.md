# Frontend Mentor - Advice Generator App Solution

[Español](./README.es.md)

This is my solution to the [Advice Generator App challenge](https://www.frontendmentor.io/challenges/advice-generator-app-QdUG-13db) on Frontend Mentor. I built a responsive advice card with React and Tailwind CSS. It retrieves advice from the Advice Slip API when the page loads and when the dice button is clicked.

The advice comes from an external API, so an internet connection is required to load new advice.

---

## Table of contents

- [Overview](#overview)
- [The challenge](#the-challenge)
- [Design](#design)
- [Links](#links)
- [My process](#my-process)
- [Built with](#built-with)
- [What I learned](#what-i-learned)

---

## Overview

The app displays an advice number and its text in a centered card. A dice button requests another piece of advice. The card also shows a loading message while a request is in progress and an error message if the request fails.

---

## The challenge

Users should be able to:

- View a layout adapted to mobile and desktop screens.
- See the dice button's hover state.
- Generate another piece of advice by clicking the dice button.

---

## Design

- Desktop design

<img src="./design/desktop-design.jpg" alt="Desktop design preview" width="600">

- Active states

<img src="./design/active-states.jpg" alt="Interactive states preview" width="400">

- Mobile design

<img src="./design/mobile-design.jpg" alt="Mobile design preview" width="200">

---

## Links

- Challenge URL: [Advice Generator App on Frontend Mentor](https://www.frontendmentor.io/challenges/advice-generator-app-QdUG-13db)
- Solution URL: [GitHub repository](https://github.com/mlopezl/advise-generatior-app)
- Live Site URL: [Live site](https://mlopezl.github.io/advise-generatior-app/).

---

## My process

- Built the card with React components for the advice number, text, divider, and button.
- Used Tailwind CSS utilities for the layout and responsive presentation.
- Kept the current advice, loading state, and error state in React state.
- Moved the API request into a separate module so the card component handles presentation and state.
- Configured Vite to generate the GitHub Pages build in `docs/` with relative asset paths.
- Used Vite for development and pnpm for dependency management.

---

## Built with

- HTML5
- React and React Hooks
- Tailwind CSS
- JavaScript (ES6+)
- Advice Slip API
- Vite
- pnpm
- Responsive design

---

## What I learned

- How to fetch data from a third-party API in a React app.
- How to represent loading and request errors in component state.
- How to keep API code separate from the component that displays its data.
