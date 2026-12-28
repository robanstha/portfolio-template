# Portfolio Template

A customizable Angular 19 portfolio with Docker workflows, a documented Makefile, and GitHub Actions that publish the site to GitHub Pages.

![Angular](https://img.shields.io/badge/Angular-19-DD0031?style=for-the-badge&logo=angular)
![TypeScript](https://img.shields.io/badge/TypeScript-5.6-3178C6?style=for-the-badge&logo=typescript)
![Docker](https://img.shields.io/badge/Docker-Alpine-2496ED?style=for-the-badge&logo=docker)
![License](https://img.shields.io/badge/License-MIT-green?style=for-the-badge)

## Features

- Responsive single-page portfolio with hero, about, skills, projects, experience, and contact sections
- Smooth section navigation and entrance animations
- Production Docker image served by nginx
- Local Node.js workflow or a Docker-only workflow
- GitHub Pages deployment from `main`

## Prerequisites

Use one of these setups:

- **Local:** Node.js 22 (`nvm use` reads `.nvmrc`) and npm
- **Docker:** Docker 20+ and Docker Compose 2+

## Quick start

```bash
git clone https://github.com/robanstha/portfolio-template.git
cd portfolio-template
make help
```

### Local Node.js

```bash
make install
make dev
# http://localhost:4200
```

### Docker

```bash
make setup
make docker-dev
# http://localhost:4200
```

`make` with no target prints the full command list.

## Common commands

| Command | Purpose |
| --- | --- |
| `make help` | Show grouped, colorized targets |
| `make dev` | Start the local Angular dev server |
| `make build` | Create a production build |
| `make test` | Run unit tests once |
| `make pages` | Build a GitHub Pages artifact |
| `make docker-dev` | Run development in Docker |
| `make docker-prod` | Preview the production nginx image |
| `make clean` | Remove local build output |

GitHub Pages project sites are served from `/<repo>/`. Build with the matching base href when you preview that layout locally:

```bash
make pages BASE_HREF=/portfolio-template/
make pages-preview
```

## Customize

Edit the live page content in:

- `src/src/app/components/` — section copy, projects, skills, and experience
- `src/src/index.html` — title, description, and favicon
- `src/src/app/core/services/portfolio-data.service.ts` — shared portfolio metadata

## GitHub Pages

Yes. This repository can deploy to GitHub Pages with GitHub Actions.

1. Push this branch to GitHub.
2. Open **Settings → Pages**.
3. Set **Source** to **GitHub Actions**.
4. Push to `main`, or run the **Deploy to GitHub Pages** workflow manually.

The workflow in `.github/workflows/pages.yml`:

- Runs unit tests
- Builds the Angular production output with the Pages base href
- Adds `404.html` and `.nojekyll`
- Deploys `src/dist/angular-frontend/browser` to GitHub Pages

After the first successful run, the site is available at:

`https://<user>.github.io/<repo>/`

Pull requests run `.github/workflows/ci.yml`. Pushes to `main` also publish the production image with `.github/workflows/ghcr.yaml`.

## Docker production preview

```bash
make docker-prod
# http://localhost
```

## Testing

```bash
make test
make coverage
make docker-test
```

## Project layout

```
portfolio-template/
├── src/                      # Angular application
├── Dockerfile                # Development, test, and preview images
├── Dockerfile.prod           # nginx production image
├── docker-compose.yml
├── Makefile
├── .github/workflows/        # CI, Pages, and GHCR
└── README.md
```

## License

MIT. See [LICENSE](LICENSE).
