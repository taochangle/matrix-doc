# Matrix Doc

Documentation site for the Matrix framework, built with [VitePress](https://vitepress.dev/).

## Development

```bash
npm install
npm run dev
```

## Build

```bash
npm run build      # Output to .vitepress/dist/
npm run preview    # Preview the built site
```

## Deploy (GitHub Pages)

Push to `main` branch triggers automatic deployment via GitHub Actions.

**First-time setup:**

1. Go to repo **Settings → Pages**
2. **Source** → select **GitHub Actions**
3. Push to `main` — the workflow in `.github/workflows/deploy.yml` builds and deploys

The site will be available at `https://taochangle.github.io/matrix-doc/`.

## Structure

```
├── .vitepress/
│   └── config.ts      # Site configuration
├── index.md           # Home page
├── guide/             # User guide
│   ├── index.md       # Quick start
│   ├── installation.md
│   ├── structure.md
│   ├── routing.md
│   ├── controllers.md
│   ├── middleware.md
│   ├── container.md
│   ├── request.md
│   └── response.md
└── api/               # API reference
    ├── index.md
    ├── application.md
    ├── container.md
    ├── router.md
    ├── pipeline.md
    ├── request.md
    └── response.md
```

## License

MIT
