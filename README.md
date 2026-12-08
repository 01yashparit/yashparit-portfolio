# YashParit Portfolio

The initial project foundation for a statically exported Next.js portfolio.

## Requirements

- Node.js 22 (Node.js 20.9 or later is required by the configured Next.js version)
- npm

## Local development

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Validation and production build

```bash
npm run typecheck
npm run lint
npm run build
```

The production build is exported as static files in `out/`, ready for a later Firebase Hosting setup. This application does not use a Next.js server at runtime.

## Project documentation

See [`Docs/`](./Docs/) for the product requirements, architecture, design direction, development phases and engineering rules. Project progress and decisions are recorded in [`Docs/MEMORY.md`](./Docs/MEMORY.md), and release changes in [`CHANGELOG.md`](./CHANGELOG.md).

## Environment variables

`.env.example` is a placeholder for future client configuration. No Firebase integration or environment variables are required in this phase. Keep real environment files and credentials out of version control.
