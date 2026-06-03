# Dog Viewer

A simple React app that displays random dog images from the [Dog CEO API](https://dog.ceo/dog-api/documentation).

## Features

- Random main dog image with breed label
- Grid of 10 thumbnail dogs; click to set the main image
- Smooth hover scale on thumbnails
- Favorites sidebar: add the main image, select favorites as main, remove items
- Responsive layout (desktop sidebar, mobile bottom drawer)
- Accessible controls (keyboard, ARIA labels, focus styles)

## Prerequisites

- Node.js 22.12 or newer

## Run locally

```bash
npm install
npm run dev
```

Open the URL shown in the terminal (usually `http://localhost:5173`).

## Build for production

```bash
npm run build
npm run preview
```

## Tech stack

- React + TypeScript
- Vite
- CSS Modules
