# Day 8 — Utopia

**Date:** November 8, 2026  
**Theme:** Utopia  
**Working title:** Hidden Rapids of the Tallulah River  
**Focus:** Georgia Power Tugalo plant `34.71396, -83.35183`  
**Script:** `scripts/day08_tugalo_undammed.py`

## Story

Tugalo Dam (1923) drowned ~597 acres at the Tallulah–Chattooga confluence. Utopia = dam gone, pool gone, free rivers back.

## Deliverables

| Output | Role |
| --- | --- |
| `2026/day-08.html` | Leaflet swipe (now left ↔ utopia right) |
| `2026/images/day-08-now.png` | Now overlay |
| `2026/images/day-08-utopia.png` | Utopia overlay |
| `2026/images/day-08.png` | Static dual-panel gallery still |
| `2026/images/day-08-bounds.json` | Image overlay bounds + dam |

## Setup / run

```text
bash scripts/setup.sh
uv run python scripts/2026/day08_tugalo_undammed.py
```

If USGS 3DEP is down (504 / WMS unavailable):

```text
uv run python scripts/2026/day08_tugalo_undammed.py --source opentopo
# optional: export OPENTOPOGRAPHY_API_KEY=...  (else uses OT demo key)
# or: uv run python scripts/2026/day08_tugalo_undammed.py --dem data/raw/tugalo_dem.tif
```

Behind Zscaler, trust the corporate cert if HTTPS fails.

## Honesty

The lake outline is the flat water surface in the USGS 3DEP DEM, not a surveyed shoreline. The restored valley under that pool is **schematic** (not surveyed bathymetry). Credit that on the map.
