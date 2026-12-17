# Parth Verma Portfolio

A responsive personal portfolio built with React and Vite.

## Run locally

Requires Node.js 20.19+ or 22+.

```sh
npm install
npm run dev
```

Create and preview a production build:

```sh
npm run build
npm run preview
```

## Deploy with GitHub Pages

The GitHub Actions workflow in `.github/workflows/pages.yml` builds and deploys the site whenever changes are pushed to `main`.

In the repository settings, open **Pages** and select **GitHub Actions** as the publishing source. To use a custom domain, add it in the Pages settings, then configure the DNS records GitHub provides at your domain registrar.

## Portfolio content

- `src/data.js`: profile details, social links, experience, skills, and impact metrics.
- `src/main.jsx`: page sections and interactions.
- `src/style.css` and `src/animations.css`: responsive styling and motion.
- `public/images/`: portfolio photos, logos, and icons.
