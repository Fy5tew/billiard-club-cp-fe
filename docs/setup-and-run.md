# Setup and run

## Prerequisites

- Node.js 24 and npm (the versions used by CI and the Docker build).
- A reachable [BCCP backend](https://github.com/f5bccp/bccp-be) for API-backed features.
- Docker with Compose only if running the frontend container.

## Local development

Run from the frontend repository root:

```bash
npm ci
npm run dev
```

Use a root `.env` file for local development. The example below assumes the backend uses its local Nginx proxy on port 80. Resolve both `fe.bccp.test` and `api.bccp.test` to the Docker host (use `127.0.0.1` when running everything on your machine, for example via the hosts file).

```dotenv
HOST=fe.bccp.test
PORT=4200
VITE_API_BASE_PATH=http://api.bccp.test
VITE_API_REQUEST_TIMEOUT=10000
VITE_API_REQUEST_STALE_TIME=30000
VITE_API_REQUEST_RETRIES=2
```

Open `http://fe.bccp.test:4200`, or use the URL Vite prints. For this example the **backend** needs:

- `API_DOMAIN=api.bccp.test` so its Nginx proxy routes requests to the Gateway.
- `API_GATEWAY__CLIENT_ORIGIN=http://fe.bccp.test:4200` for credentialed CORS. Use the exact frontend origin, including the port.
- `IDENTITY__ACTIVATION_URL=http://fe.bccp.test:4200/activation?token={{token}}` if testing registration and activation by email.

Use the API address **as seen by the browser**, not a Compose-only hostname such as `api-gateway`. The current gateway uses a `SameSite=Strict` refresh cookie, so keep frontend and API on the same site, as in the two sibling hostnames above. CORS permission alone does not make that cookie work across unrelated sites.

## Environment variables

| Variable | Purpose |
| --- | --- |
| `HOST` | Vite dev-server bind address in `vite.config.ts`; the frontend Docker image does not use it to bind Nginx. |
| `PORT` | Vite dev-server port and, separately, the host port published by local frontend Compose. Nginx listens on port 80 inside the container. |
| `VITE_API_BASE_PATH` | Browser-visible API base URL or relative path. The checked-in frontend Nginx serves static files and does **not** proxy `/api`. A relative base such as `/api` works only if a separate reverse proxy routes it to the API. |
| `VITE_API_REQUEST_TIMEOUT` | Axios request timeout in milliseconds. |
| `VITE_API_REQUEST_STALE_TIME` | React Query stale time in milliseconds. |
| `VITE_API_REQUEST_RETRIES` | Retry limit for eligible React Query requests. |
| `VITE_SHOW_VERSIONS` | Optional. Set to `true` to show frontend and backend versions at the bottom of the sidebar. Off by default. |

Set all four `VITE_API_*` settings; the config has no defaults for them. These values and the optional version flag are public, so do not put secrets in them.

Enable `API_GATEWAY__SHOW_VERSIONS=true` on the backend as well. A deployment can map a single `SHOW_VERSIONS` switch to both container settings.

The sidebar shows the frontend build (`WEB`) and the Gateway build (`API`) below the account actions. In the collapsed sidebar, hover over or focus the tag icon to see them. While `GET /version` is loading, the sidebar shows `API: …` and copying is disabled. If the request fails or returns no version, the sidebar shows `API: Unknown`. Once the request finishes, click the icon or text to copy both lines.

## Build, preview, and checks

| Command | Purpose |
| --- | --- |
| `npm run dev` | Start the Vite dev server. |
| `npm run build` | Run `tsc -b` and build static assets into `dist/`. |
| `npm run preview` | Preview an existing build locally; it is not the Docker/Nginx runtime. |
| `npm test` | Run Jest. |
| `npm run typecheck` | Run the repository's `tsc --noEmit` script. |
| `npm run lint:check` / `npm run lint:fix` | Check or fix ESLint findings. |
| `npm run format:check` / `npm run format:write` | Check or apply Prettier formatting in `src`. |

A regular Vite build embeds the frontend values at build time. For a local preview using the sample backend CORS origin, stop the dev server and run:

```bash
npm run build
npm run preview -- --host fe.bccp.test --port 4200 --strictPort
```

## Docker and CI

From the frontend repository, with the local `.env` in place:

```bash
docker compose up --build
```

This runs the frontend **only** via the `web-client` service. Keep the backend running separately. Compose maps `PORT` on the host to Nginx port 80. If switching from Vite to Docker on the same port, stop the dev server first.

The Docker `local` target builds with placeholders from the checked-in `.env.deploy`; CI does the same and uses the `prod` target to copy the resulting `dist/`. At container startup, the entrypoint reads the four `VITE_API_*` settings and optional `VITE_SHOW_VERSIONS` flag from its environment. Nginx replaces the placeholders when serving HTML and JavaScript and uses `index.html` as the SPA fallback. Pass the four API settings to a published image when running it, and the version flag if needed. Recreate the container when they change; the image does not need to be rebuilt.

GitHub Actions build and publish frontend images under `ghcr.io/f5bccp/bccp-fe/client` on branch pushes. The default branch publishes `latest`; other published branches use `<branch>-latest`. The workflow publishes images but does not deploy them.

The frontend version is `local` for builds made from local sources, including the Docker `local` target. CI embeds the canonical published tag in the Vite artifact: `develop-<short-sha>` on develop, or the `package.json` version (e.g. `1.0.0`) on the default branch. Pulling via a `latest` alias does not change the embedded version.
