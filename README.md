# Candy Match

A scalable Match-3 game built with React, Express, and MongoDB.

## Features

- **Guest-based Progression**: No account needed, progress is saved to local storage and synced with the backend.
- **Level System**: Multiple levels with increasing difficulty and target scores.
- **Session Tracking**: Backend tracking of game sessions for anti-cheat and analytics.
- **Global Leaderboards**: Compete with other players globally.
- **Special Tiles**: Striped, Wrapped, and Color Bomb tiles for explosive gameplay.
- **Responsive Design**: Fully playable on mobile and desktop.

## Tech Stack

- **Frontend**: React 19, Tailwind CSS 4, Motion, Lucide React.
- **Backend**: Node.js, Express, Mongoose (MongoDB), Zod (Validation).
- **Development**: Vite, tsx, MongoDB Memory Server (for local development without a real DB).

## Getting Started

1. Install dependencies:
   ```bash
   npm install
   ```

2. Run the development server:
   ```bash
   npm run dev
   ```

3. Build for production:
   ```bash
   npm run build
   ```

## Project Structure

- `server/`: Backend controllers, middleware, models, and routes.
- `src/`: Frontend React application.
- `server.ts`: Main entry point for the Express server.
- `seed.ts`: Script to seed initial level data.
