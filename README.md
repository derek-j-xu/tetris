# Tetris

A modern web version of Tetris built with React, TypeScript, and Vite.

## Features

- Classic Tetris gameplay with all 7 standard pieces (I, O, T, S, Z, J, L)
- Smooth piece rotation with wall-kick mechanics
- Line clearing with score calculation
- Progressive difficulty (speed increases with level)
- Next piece preview
- Score tracking and level progression
- Pause/resume functionality
- Responsive design for mobile and desktop
- Modern, beautiful UI with gradient backgrounds

## Getting Started

### Prerequisites

- Node.js (v18 or higher recommended)
- npm or yarn

### Installation

1. Install dependencies:
```bash
npm install
```

2. Start the development server:
```bash
npm run dev
```

3. Open your browser and navigate to the URL shown in the terminal (usually `http://localhost:5173`)

### Building for Production

```bash
npm run build
```

The built files will be in the `dist` directory.

## Controls

- **← / →** : Move piece left/right
- **↓** : Soft drop (move piece down faster)
- **↑ / Space** : Rotate piece
- **Enter** : Hard drop (instantly drop piece)
- **P** : Pause/Resume game

## Game Rules

- Clear horizontal lines to score points
- Score increases with:
  - Single line: 100 × (level + 1)
  - Double lines: 300 × (level + 1)
  - Triple lines: 500 × (level + 1)
  - Tetris (4 lines): 800 × (level + 1)
- Level increases every 10 lines cleared
- Game speed increases with each level
- Game ends when pieces reach the top of the board

## Technologies Used

- **React 18** - UI library
- **TypeScript** - Type safety
- **Vite** - Build tool and dev server
- **CSS3** - Styling with modern features

## Project Structure

```
src/
  ├── components/     # React components
  ├── hooks/          # Custom React hooks
  ├── types.ts        # TypeScript type definitions
  ├── constants.ts    # Game constants
  ├── gameLogic.ts    # Core game logic
  ├── App.tsx         # Main app component
  └── main.tsx        # Entry point
```
