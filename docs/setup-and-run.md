# Setup And Run

## Prerequisites

- Node.js: version NOT FOUND IN CODEBASE
- Package manager: npm is evidenced by `package-lock.json`

## Install

```bash
npm install
```

Evidence:

- dependencies are declared in `package.json`
- lockfile is `package-lock.json`

## Environment Variables

The frontend reads env values from `import.meta.env` in `src/config/env.config.ts`.

Variables present in `.env`:

- `VITE_API_BASE_PATH`
- `VITE_API_REQUEST_TIMEOUT`
- `VITE_API_REQUEST_STALE_TIME`
- `VITE_API_REQUEST_RETRIES`
- `HOST`
- `PORT`

Example source:

- `.env`

## Available Scripts

From `package.json`:

- `npm run dev`
  - starts Vite dev server
- `npm run build`
  - runs TypeScript build then Vite build
- `npm run lint`
  - runs ESLint with `--fix`
- `npm run format`
  - runs Prettier on `src`
- `npm run typecheck`
  - runs `tsc --noEmit`
- `npm run preview`
  - runs Vite preview

## Local Development

```bash
npm run dev
```

Supporting config:

- Vite server host/port are read in `vite.config.ts`
- `.env` currently defines:
  - `HOST=fe.bccp.local`
  - `PORT=4200`

## Build

```bash
npm run build
```

Build chain from `package.json`:

- `tsc -b`
- `vite build`

## Typecheck

```bash
npm run typecheck
```

## Lint And Format

```bash
npm run lint
npm run format
```

Lint config is in `eslint.config.js`.

## Runtime Initialization

At startup the app:

1. configures Day.js plugins in `src/config/dayj.config.ts`
2. imports global CSS reset in `src/root.styles.css`
3. creates React root in `src/main.tsx`

## Docker

Docker-related files exist:

- `Dockerfile`
- `docker-compose.yaml`
- `docker-entrypoint.sh`
- `nginx.conf`

Detailed container workflow: NOT FOUND IN CODEBASE
