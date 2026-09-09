# Memory Card

A React memory card game powered by the [PokéAPI](https://pokeapi.co/). Select each Pokémon once to build your streak. After every selection, the cards are shuffled. Selecting a Pokémon that you have already chosen ends the streak and resets the score.

## Features

- Loads 20 random Pokémon when the game starts
- Displays each Pokémon's image and name
- Shuffles the cards after every selection
- Tracks the current streak
- Resets the streak when a card is selected twice

## Getting started

### Requirements

- Node.js 18 or newer
- npm
- An internet connection, so the app can request Pokémon data from PokéAPI

### Installation

```bash
npm install
```

### Development

Start the Vite development server:

```bash
npm run dev
```

Open the local URL shown in the terminal, usually `http://localhost:5173`.

## Available scripts

| Command           | Description                                  |
| ----------------- | -------------------------------------------- |
| `npm run dev`     | Start the development server with hot reload |
| `npm run build`   | Create a production build in `dist/`         |
| `npm run preview` | Preview the production build locally         |
| `npm run lint`    | Check the source with Oxlint                 |

## How it works

On startup, the app chooses 20 unique Pokémon IDs from 1 to 1025 and requests their data from PokéAPI. The selected Pokémon names are stored in a `Set`, which makes it possible to detect repeated selections. The card list is shuffled after every click so the cards do not stay in the same position.

## Tech stack

- React 19
- Vite
- JavaScript (ES modules)
- Oxlint
- PokéAPI
