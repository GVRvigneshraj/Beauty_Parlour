# Thamarai Traditional Beauty Parlour

A responsive website for **Thamarai Traditional Beauty Parlour**, built with React, Vite, and Tailwind CSS and pre-configured for **GitHub Pages** deployment.

## Live Public URL via GitHub Pages

1. Push this repository to GitHub (use the **GitHub** button in AI Studio).
2. On GitHub, open your repository **Settings → Pages**.
3. Under **Build and deployment → Source**, select **GitHub Actions**.
4. The included workflow (`.github/workflows/deploy.yml`) will automatically build the app into a static `dist/index.html` bundle with relative asset paths and publish it to:

```text
https://<your-username>.github.io/<your-repo-name>/
```

Every future push to `main` or `master` automatically rebuilds and updates the live site. You can also trigger a manual deploy from the **Actions** tab.

## Local Development

```bash
npm install
npm run dev
```

## Production Build

```bash
npm run build
npm run preview
```
