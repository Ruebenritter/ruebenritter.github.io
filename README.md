# Ruebenritter's portfolio

A single-page game developer portfolio built with Vue's Composition API, Vite, and Tailwind CSS.

## Development

Requires Node.js 24 and npm.

```sh
npm ci
npm run dev
```

Run `npm run build` to generate the static site in `dist`, and `npm run preview` to preview the production build. Edit the project list in `src/data/projects.js` to update the overview and featured work.

## Deployment

In the repository's **Settings → Pages**, select **GitHub Actions** as the build and deployment source. The workflow builds pull requests to `main` and builds and deploys pushes to `main`. It can also be started manually from the Actions tab on `main`.
