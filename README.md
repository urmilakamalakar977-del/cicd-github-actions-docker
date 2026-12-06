# Minor Project: CI/CD Pipeline using GitHub Actions

Automated Docker build and push to Docker Hub triggered on every `push` to `main`.

## Files
- `app.js` — Minimal Node.js 22 HTTP microservice (`/` and `/health`)
- `app.test.js` — Built-in `node:test` verification
- `Dockerfile` — Lightweight `node:22-alpine` non-root container image
- `.github/workflows/docker-ci-cd.yml` — Runs unit tests, builds Docker image, and pushes `:latest` and `:<sha>` to Docker Hub
