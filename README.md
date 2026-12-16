# Prismxy

[![CI](https://github.com/XYIAN/prismxy/actions/workflows/ci.yml/badge.svg)](https://github.com/XYIAN/prismxy/actions/workflows/ci.yml)

A front-end prototype of a personal profile builder: a dark, glassy UI with an animated prism
background, a profile wizard, a dashboard and public profile pages.

**Live:** https://prismxy.netlify.app

![Prismxy landing page](docs/screenshots/home.png)

| Portfolio | Profile wizard | Public profile |
| --- | --- | --- |
| ![Portfolio gallery](docs/screenshots/portfolio.png) | ![Profile wizard, step 1 of 4](docs/screenshots/create.png) | ![Public profile page](docs/screenshots/profile.png) |

Screenshots are of a local production build (`npm run build && npm run start`) at 1280x800.

## Status

This is a UI prototype. There is no backend, no database and no sign-in.

- Every profile, project and statistic shown is sample data hard-coded in `src/constants/` and in
  the page files.
- The profile wizard and the dashboard keep their state in memory. Nothing you enter is sent
  anywhere, and it is gone when you reload. Finishing the wizard redirects to `/user/<your-slug>`,
  which is a 404 unless the slug is one of the two sample profiles, because the new profile is
  never stored.
- The contact form does not send messages.
- `/privacy` describes what the prototype does with data; there are no terms of service because
  there is no service.

## What is in it

| Route | What it shows |
| --- | --- |
| `/` | Landing page: hero, feature grid, call to action |
| `/about` | Sample profile: hero with stats and social links, badges |
| `/portfolio` | Project gallery; a card opens a detail overlay |
| `/contact` | Contact details and a form (not wired up) |
| `/create` | Four-step profile wizard: name, appearance (theme, font, colours), sections, preview |
| `/dashboard` | List of sample profiles with create and delete, in memory |
| `/user/[slug]` | Public profile page; `john-doe` and `creative-portfolio` exist, anything else is a 404 |
| `/privacy` | What the prototype does and does not do with data |

A canvas particle animation (`PrismBackground`) runs behind every page.

The repo also contains components that no page mounts yet: a navbar with a theme switcher, an
edit-mode toggle, an "easter egg" sparkle effect and a Chart.js stats chart
(`src/components/layout/Navbar.tsx`, `src/components/common/`, `src/components/visuals/`).

## Tech stack

| | Version |
| --- | --- |
| Node.js | 26 (see `.nvmrc`; `engines` allows `>=24`) |
| Next.js (App Router) | 16.5.1 |
| React | 19.3.1 |
| TypeScript | 6.0 |
| PrimeReact / PrimeIcons / PrimeFlex | 10.9.9 / 7.0.0 / 3.3 |
| Tailwind CSS | 3.4 |
| Sass | 1.x |
| Anime.js | 3.2 |
| Chart.js / react-chartjs-2 | 4.x / 5.x |
| ESLint | 10 (flat config, `eslint-config-next` 16.5.1) |

PrimeReact and PrimeIcons are pinned to 10.9.9 and 7.0.0, the last MIT-licensed releases.

## Getting started

Requires Node.js 26 (`nvm use` reads `.nvmrc`).

```bash
npm ci
npm run dev        # http://localhost:3000
```

| Script | Does |
| --- | --- |
| `npm run dev` | Development server |
| `npm run build` | Production build |
| `npm run start` | Serve the production build |
| `npm run lint` | ESLint |
| `npm run type-check` | `tsc --noEmit` (`npm run typecheck` is an alias) |

There are no automated tests yet. CI runs lint, type-check and build on every push and pull request.

## Project layout

```
src/
  app/          routes (App Router)
  components/   common, landing, dashboard, wizard, profile, portfolio, contact, layout, visuals
  constants/    themes, fonts and the sample profile / portfolio data
  hooks/        useTheme, useProfile, usePrismAnimation
  styles/       shared SCSS
  types/        shared TypeScript types
public/         background and icon images
```

## Deployment

Deployed on Netlify from `main` with the Next.js runtime. `netlify.toml` pins the Node version;
the build command (`npm run build`) is set in the Netlify UI.

See [CHANGELOG.md](CHANGELOG.md) for the history.

## License

[MIT](LICENSE)
