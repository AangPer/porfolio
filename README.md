# Angel Peralta — Portfolio

My portfolio as a UI/UX Engineer, in English (`/`) and Spanish (`/es`).

Built with Next.js, React, TypeScript, Tailwind CSS, Three.js, Rive and Framer Motion.

## Getting started

```bash
npm install
npm run dev
```

Then open [http://localhost:3000](http://localhost:3000).

| Command         | What it does                                  |
| --------------- | --------------------------------------------- |
| `npm run dev`   | Starts the development server                 |
| `npm run build` | Builds the site for production                |
| `npm test`      | Checks projects, translations and page scroll |
| `npm run lint`  | Looks for code problems                       |

## Where things are

- `data/projects.ts`: projects, with their covers and galleries
- `data/experience.ts`: jobs, skills and education
- `data/es.ts`: Spanish version of every text, by its English original
- `components/globeThemes.tsx`: planet and vortex look for each page
- `components/vortexScene.tsx`: the Three.js vortex

## Publishing

Shared links need the public address of the site. Vercel provides it; anywhere
else, set `SITE_URL` (for example `https://example.com`) when building.
