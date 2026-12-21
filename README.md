# BCCP Frontend

React and TypeScript frontend for the Billiard Club Control Platform. It runs on Vite during development and is served by Nginx in the Docker image.

- [Local setup, environment variables, and Docker](docs/setup-and-run.md)
- [Frontend architecture](docs/frontend-architecture.md)
- [API and authentication requests](docs/api-layer.md)
- [Backend repository](https://github.com/f5bccp/bccp-be)

Use Node.js 24 and npm. Set up the frontend `.env` and the backend API first, as described in the setup guide.

```bash
npm ci
npm run dev
```

Run `npm test` for the Jest suite and `npm run build` to build `dist/`.
