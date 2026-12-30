# Agent instructions: cts-30-day-map-challenge

This repository holds Colin Stiles's yearly `#30DayMapChallenge` entries and the static gallery at [challenge.colinstiles.com](https://challenge.colinstiles.com). The gallery is GitHub Pages with no build step.

Follow this file for setup, test, preview, and secret handling. `CLAUDE.md` adds Claude-only review notes. Cursor loads `.cursor/rules/`.

## Setup

Python 3.13 is required. The geospatial stack, including GeoPandas, Rasterio, and ArcGIS, installs on 3.13 with the locked pins in `uv.lock`.

Use the shared installer:

```bash
bash scripts/setup.sh
```

That script installs system tools (`git`, `curl`, Kerberos headers when missing), installs `uv` if needed, installs Python 3.13, and runs `uv sync --locked`. Failures must stop the setup; do not hide install errors.

The same script is used by:

- `.devcontainer/devcontainer.json`
- `.cursor/environment.json`
- `.github/workflows/ci.yml`

Day folders do not have their own installers. Days 6, 8, and 15 use the same locked environment as the rest of the repo.

## Build, test, and lint

The published site has no build step. CI still checks the Python environment on pull requests:

```bash
uv sync --locked
uv run ruff check .
uv run pytest
```

Run map scripts with `uv run python scripts/2026/<script>.py`.

## Preview

Serve the gallery from the repository root on port 8080:

```bash
uv run python -m http.server 8080 --bind 0.0.0.0
```

Then open `http://localhost:8080/` or `http://localhost:8080/?year=2026`.

## Secrets

- Copy `.env.example` to `.env` for local names only. Never commit `.env` or real values.
- Names used by this repo: `ARCGIS_PORTAL_URL`, `ARCGIS_USERNAME`, `ARCGIS_PASSWORD`, `ARCGIS_API_KEY`, `OPENTOPOGRAPHY_API_KEY`, `SSL_CERT_FILE`, `REQUESTS_CA_BUNDLE`.
- Put GitHub Actions secrets in the repository settings, not in committed files.
- Behind a corporate TLS-inspecting proxy, point `SSL_CERT_FILE` and `REQUESTS_CA_BUNDLE` at a CA bundle. Do not disable TLS verification except as a temporary internal troubleshooting step.

## What not to touch

- Do not change GitHub Pages hosting, the custom domain, DNS, billing, or branch protection.
- Do not change the Pages publish source, build command, or output directory.
- Do not commit `.env`, credentials, virtualenvs, `data/raw/`, `data/processed/`, or large spatial binaries listed in `.gitignore`.
- Do not push directly to `main`. Open a pull request.
- `arcpy` stays an ArcGIS Pro desktop install. Do not add it to `pyproject.toml`.

## GIS handling

- Never read binary spatial files such as `.shp`, `.gdb`, `.tif`, `.gpkg`, or `.pbf` into context.
- Do not read `.csv`, `.json`, or `.geojson` files over 1 MB into context.
- State the CRS explicitly for every spatial operation.
- Keep gallery metadata in `assets/2026/js/days-data.js` in sync with each year's plan table.

## Validation

- Python: `uv sync --locked`, `uv run ruff check .`, `uv run pytest`
- After gallery edits, preview `index.html` on port 8080 and confirm the year tabs and day cards still load.
