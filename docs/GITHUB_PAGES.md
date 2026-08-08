# GitHub Pages deployment

Pushing to `main` deploys the React frontend through the GitHub Actions workflow in
`.github/workflows/deploy-pages.yml`.

Before the first deployment, open the repository's **Settings → Pages** and set the
source to **GitHub Actions**. The published site will be available at:

`https://veerarun.github.io/Vision-X/`

GitHub Pages hosts only static files. The deployed app stores patient data and
offline therapy blueprints in the visitor's browser when no backend is configured.
To use a hosted API instead, add a `VITE_API_BASE_URL` repository variable. The
deployment workflow passes it to the build automatically.
