# Bus Simulation Frontend

The frontend for the transit simulation system. Displays real-time vehicle positions on an interactive map, pulling live data from the [transit backend](https://github.com/omisoul/transit-backend).

Built with React, Vite, Leaflet, and TanStack Query.

---

## Getting Started

### Prerequisites

- Node.js 18+
- The transit server running on `http://localhost:4000`

### Install & run

```bash
npm install
npm run dev
```

The app runs on `http://localhost:5173` by default.

---

## Project Structure

```
├── index.html
├── src/
│   └── ...          # React components, hooks, styles
├── vite.config.js
└── package.json
```

---

## Tech Stack

| Package                 | Purpose                 |
| ----------------------- | ----------------------- |
| React 19                | UI framework            |
| Vite                    | Dev server & bundler    |
| Leaflet + react-leaflet | Interactive map         |
| TanStack Query          | Data fetching & polling |

---

## Scripts

```bash
npm run dev      # Start dev server
npm run build    # Production build
npm run preview  # Preview production build
npm run lint     # Lint with ESLint
```

---

## Notes

- Designed to work alongside the transit server — make sure it's running before starting the client
- Vehicle positions are fetched on a polling interval; no WebSocket required
- Built for learning and prototyping real-time map UIs
