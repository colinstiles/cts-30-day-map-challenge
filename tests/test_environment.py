"""Smoke tests for the locked Python environment and gallery files."""

from __future__ import annotations

import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]


def test_python_is_313() -> None:
    assert sys.version_info[:2] == (3, 13)


def test_core_packages_import() -> None:
    import arcgis  # noqa: F401
    import geopandas  # noqa: F401
    import matplotlib  # noqa: F401
    import numpy  # noqa: F401
    import rasterio  # noqa: F401
    import rioxarray  # noqa: F401


def test_gallery_index_exists() -> None:
    index = ROOT / "index.html"
    assert index.is_file()
    text = index.read_text(encoding="utf-8")
    assert "30 Day Map Challenge" in text


def test_day_requirements_are_not_separate_installers() -> None:
    leftovers = [
        ROOT / "2026" / "day-06" / "requirements.txt",
        ROOT / "2026" / "day-08" / "requirements.txt",
        ROOT / "2026" / "day-15" / "requirements.txt",
        ROOT / "requirements.txt",
        ROOT / "requirements-dev.txt",
    ]
    present = [path for path in leftovers if path.exists()]
    assert present == []
