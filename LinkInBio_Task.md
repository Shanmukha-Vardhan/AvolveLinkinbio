# Link-in-Bio Page for PixelKai

## Overview
A high-conversion mobile hub for the "PixelKai" gamer/streamer persona. This page is designed to consolidate the creator's digital footprint with a focus on traffic control to Twitch/YouTube.

## Features
- **Mobile-First Design**: Optimized for mobile devices with a centered card layout on desktop.
- **Glassmorphism UI**: Frosted glass effect cards with purple/pink gradients.
- **Traffic Control**: "Live on Twitch" link is featured and animated to draw attention.
- **Dynamic Background**: Blurred gameplay screenshot with overlay effects.
- **No-Code Logic**: Simple anchor tags for socials and a "Copy Link" share button using `navigator.clipboard`.

## Tech Stack
- **React**: For component-based structure.
- **Vanilla CSS**: For all styling (no Tailwind CSS).
- **Vite**: For fast development and building.

## Project Structure
- `src/components/`: Contains `Profile`, `LinkCard`, `Socials`, and `ShareButton` components.
- `src/App.jsx`: Main application logic and data.
- `src/index.css`: Global styles and variables.
- `public/images/`: Generated assets (profile picture and background).

## How to Run
1.  Ensure dependencies are installed: `npm install`
2.  Start the development server: `npm run dev`
3.  Open the browser at the provided local URL (e.g., `http://localhost:5174`).
