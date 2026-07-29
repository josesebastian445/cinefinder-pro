# CineFinder Core Platform

A responsive movie and TV discovery application built with Next.js, TypeScript, Tailwind CSS, and TMDB.

## Included

- Cinematic streaming-style homepage
- Trending, popular, top-rated, and binge-worthy rows
- Movie and TV search
- Genre-based discovery
- Mood/emotion discovery
- Rating, year, media type, and sorting filters
- Movie details and TV details
- Cast, trailer, similar titles, and recommendations
- Browser-based watchlist
- Regional “Where to watch” pages
- UAE, Australia, New Zealand, India, USA, and UK region selectors
- Responsive navigation, footer, loading, and error states
- Server-side TMDB token handling
- Vercel-ready Next.js structure

## Setup

1. Extract the ZIP.
2. Open the project folder.
3. Install dependencies:

```bash
npm install
```

4. Copy the environment template:

```bash
cp .env.example .env.local
```

5. Add your TMDB Read Access Token:

```env
TMDB_ACCESS_TOKEN=your_token_here
NEXT_PUBLIC_APP_URL=http://localhost:3000
```

6. Start development:

```bash
npm run dev
```

Open `http://localhost:3000`.

## Important

CineFinder is a discovery platform. It does not host full copyrighted movies or TV episodes.
Streaming availability is regional and may change. Always confirm availability on the provider website.

## Main routes

- `/`
- `/discover`
- `/search?q=...`
- `/movie/[id]`
- `/tv/[id]`
- `/providers/movie/[id]?region=AE`
- `/providers/tv/[id]?region=AE`
- `/watchlist`
- `/about`
