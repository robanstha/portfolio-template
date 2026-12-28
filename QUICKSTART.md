# Quick start

```bash
make help
```

## Local

```bash
make install
make dev          # http://localhost:4200
make test
make build
```

## Docker

```bash
make setup
make docker-dev   # http://localhost:4200
make docker-prod  # http://localhost
```

## GitHub Pages

```bash
make pages BASE_HREF=/portfolio-template/
```

Then enable **Settings → Pages → GitHub Actions** and push to `main`.

The deploy workflow is `.github/workflows/pages.yml`.
