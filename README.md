# Prabhas Universe

An independent, unofficial fan-made web experience exploring movie universes, characters and career milestones associated with Telugu cinema actor Prabhas. The project presents film information through a cinematic interface; it is not an official streaming platform or an affiliated film-industry service.

## Features

- Cinematic home, journey, awards and legacy sections.
- Movie-universe navigation, search, movie details and character vault.
- Animated transitions, themed visuals and scroll effects.
- Embedded YouTube player with playback, seek, mute and fullscreen/cinema controls.
- Express endpoints for YouTube video details and search.

## Quick start

Install Node.js (22 LTS recommended) and npm, then run:

```bash
git clone https://github.com/sathvikn06/prabhas-universe.git
cd prabhas-universe
npm ci
npm run dev
```

Open **http://localhost:3000**. The development command starts Express and Vite middleware, rather than a standalone Vite server.

The YouTube Data API features require an appropriately restricted `YOUTUBE_API_KEY` environment variable. For local PowerShell, set `$env:YOUTUBE_API_KEY` to your own authorized key before starting the server. The original AI Studio template also documents `GEMINI_API_KEY` in a local `.env.local` file; check the actual feature configuration before supplying credentials. Never commit secrets or bundle a private key in frontend code. Before public deployment, remove embedded credential fallbacks, rotate any exposed credentials and restrict API keys and quotas.

[Original Google AI Studio project](https://ai.studio/apps/b750aa45-eee8-4f4d-9dce-290b0eedd992)

## Project structure

| Path | Purpose |
| --- | --- |
| `src/components/` | Navigation, cinematic sections, movie details and player |
| `src/context/ThemeContext.tsx` | Theme, active universe and player state |
| `src/data/` | Movie and character data |
| `src/hooks/` | Cinematic scrolling |
| `server.ts` | Express API and development/production serving |
| `vite.config.ts` | Vite, React and Tailwind configuration |

The stack is React, TypeScript, Tailwind CSS, Motion, Vite and Express.

## Build and validation

```bash
npm run lint
npm run build
```

After building, set `NODE_ENV=production` in your shell and run `npm start`. Check the home page, search/navigation, movie and character views, mobile layout and the player. Check `GET /api/health` for the server health response. YouTube lookups need network access and a valid API configuration.

These commands and features are identified from the repository source; a fresh install, build and live API/browser test have not been executed during this documentation review.

## Status and rights

This repository is a fan-made prototype. Movie names, characters, photographs, artwork, trademarks and embedded videos retain their respective owners' rights. No official affiliation, media license, or distribution rights are claimed; use only content you have permission to use and comply with YouTube's terms. Repository visibility does not itself grant an open-source or media license. Report issues with reproduction steps and do not include private credentials.
