# GIF Search

A small React app to search and preview GIFs using the Giphy API.

## Features

- Search for GIFs with instant results
- Responsive grid of GIF cards
- Detail drawer with larger preview, rating and author info

## Quick start

Install dependencies:

```bash
npm install
```

Run the development server:

```bash
npm start
```

Open http://localhost:3000 to view the app.

## Project structure (important files)

- `src/App.tsx` — main layout and drawer
- `src/components/GifCard.tsx` — card component for each GIF
- `src/context/GifContext.tsx` — search state and drawer state provider
- `src/api/fetchGifs.ts` — API helper to fetch GIFs

## Contributing

- Open an issue or submit a pull request.

## License

- MIT
