# Deploying The Registry — both paths are $0

## Option A — Vercel Hobby (recommended: zero config)

1. `npm i -g vercel`
2. `cd ~/dev/registry && vercel` → log in with GitHub → link this project
3. `vercel --prod`
4. Live at `https://registry-<something>.vercel.app` — free personal tier, SSL included, no card, no yearly cost.

## Option B — GitHub Pages (already wired)

A workflow exists at `.github/workflows/deploy-pages.yml`. Enable once:

1. Repo → **Settings → Pages → Source: GitHub Actions**
2. Push to `main` (or run the workflow manually) — it builds the static export and publishes.
3. Live at `https://man3ng.github.io/registry/`

## Free custom domain (optional, $0)

`man3ng.is-a.dev` is free forever via the [is-a.dev](https://www.is-a.dev) registry:
fork their repo, add a JSON record pointing at your host (A/CNAME from Vercel
or Pages), open a PR. Not required — both subdomains above are fine for a portfolio.

## Notes

- The old plan (buying `man3ng.me`, ~$20/yr) is now optional, not required.
- `EXPORT_MODE=1 npm run build` produces the static export locally (`out/`).
- Flip the repo public whenever you want recruiters to read the source:
  `gh repo edit man3ng/registry --visibility public`
