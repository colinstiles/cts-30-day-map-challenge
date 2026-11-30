# 30-Day Map Challenge 2026 — Master Plan

**Challenge:** #30DayMapChallenge 2026  
**Dates:** November 1–30, 2026  
**Tools:** ArcGIS Pro, Python, AGOL, GeoLibre, Sketchfab, Blender, Cesium, kepler.gl, JavaScript, CSS, HTML  
**Geographic emphasis:** Tennessee, Southeast US, forestry, water, landscape, infrastructure, planetary  
**Planning approach:** Favor original, visually strong maps that also let me experiment with cartography, analysis, and new tools.

> The official 2026 themes are listed by the 30DayMapChallenge site. The challenge is tool-agnostic, allows maps to be prepared in advance, and encourages creativity and learning rather than competition. Day 10 is specifically intended for an AI-only workflow.  
> Source: https://30daymapchallenge.com/2026/

## Expected Effort Scale

| Expected effort | Meaning |
|---|---|
| **Low** | Roughly 10–60 minutes; straightforward GIS/cartographic work |
| **Moderate** | Roughly 1–2 hours; some analysis, data preparation, or design iteration |
| **High** | Roughly 2–4 hours; substantial analysis, research, or cartographic refinement |

---

## 30 Days of Maps

| Day | Date | Official Theme | Primary Concept | Expected Effort |
|---:|---|---|---|---|
| 1 | Nov 1 | Points | Cave locations on Mars Astro Tharsis | Moderate |
| 2 | Nov 2 | Lines | Cumberland Trail and Contour lines | Low |
| 3 | Nov 3 | Polygons | Descending watersheds, from HUC2 down to HUC12 | Low |
| 4 | Nov 4 | Clusters | Tennessee InFORM fire-incident hotspot timelapse | High |
| 5 | Nov 5 | Senses: Sight | View from the Pinnacle Mountain Fire Tower | High |
| 6 | Nov 6 | Vintage | Chattanooga then & now: historic topo swipe map | Moderate |
| 7 | Nov 7 | 10 minute map | Pixel animation of 2016 Chimney Tops 2 (Sevier Co.), built in ≤10 minutes with on-screen build stamp | Moderate |
| 8 | Nov 8 | Utopia | Hidden Rapids of the Tallulah River | High |
| 9 | Nov 9 | Urban-rural | WUI structures in Hamilton County, 11×17 | Moderate |
| 10 | Nov 10 | Prompting only | AI creates a fictional place/world from scratch, purely via prompting | Moderate |
| 11 | Nov 11 | Senses: Sound | Where the guns were heard: Civil War artillery over Chattanooga | High |
| 12 | Nov 12 | Power | Year 5 of the Russia-Ukraine war: the claim and the hold | High |
| 13 | Nov 13 | Interactions | What the wars moved: conflict, flight, and the new line | High |
| 14 | Nov 14 | Borgesian map | One oak leaf, at the size of the leaf | Low |
| 15 | Nov 15 | Inside out | North Chickamauga Creek Gorge State Park, elevation turned over | Moderate |
| 16 | Nov 16 | Collaborative map | Declassified CIA map of Konar Valley, Afghanistan | Moderate |
| 17 | Nov 17 | Light & dark | Sri Chinmoy Self-Transcendence Race | Moderate |
| 18 | Nov 18 | NULL | 1994 Marathon des Sables, Mauro Prosperi gets blown 291km off course | Moderate |
| 19 | Nov 19 | Senses: Smell | Distribution of Ponderosa Pine | Low |
| 20 | Nov 20 | Hexagons | Wildfire Potential Hazard | Moderate |
| 21 | Nov 21 | OpenStreetMap | Per capita choropleth of countries that contribute to OSM | Low |
| 22 | Nov 22 | Projections | A new projection built for Day 10's fictional world | Moderate |
| 23 | Nov 23 | Senses: Taste | Tennessee agriculture/food distribution to globe | Moderate |
| 24 | Nov 24 | Network | Flow of crypto funds throughout the world | High |
| 25 | Nov 25 | Is this a map? | Make a map in a non-mapping software (pandas dataframe, Notion, etc.) | High |
| 26 | Nov 26 | Water | Watershed of North Chick Creek Gorge | High |
| 27 | Nov 27 | New tool | Middle Tennessee-Chickamauga watershed in forge3d | High |
| 28 | Nov 28 | Senses: Feeling | 3D hydro model of recent flooding in Nepal | High |
| 29 | Nov 29 | Raster | Wildfire Suppression Difficulty Index | Moderate |
| 30 | Nov 30 | Pen & paper | Hand-drawn with my left hand | Low |

---

# Daily Plan

## Day 1 — Points
**Date:** November 1  
**Concept:** Mars Caves
**Tools:** ArcGIS Pro; Python; JavaScript

### Map ideas
- **Caves on Mars** — cave point locations on Mars Astro Tharsis

### Hyperlink
- [USGS Mars Caves](https://www.usgs.gov/news/caves-mars)

### Data Source
- Mars Global Cave Candidate Catalog (MGC3)

**Expected effort:** **Moderate**

---

## Day 2 — Lines
**Date:** November 2  
**Concept:** Cumberland Trail Contours
**Tools:** ArcGIS Pro

### Map ideas
- **Cumberland contours** — contour lines surrounding the Cumberland Trail system in eastern Tennessee

### Hyperlink
- [USGS Preliminary Contours](https://www.usgs.gov/coastal-changes-and-impacts/contour-preliminary-contour-data)
- [TREC](https://experience.arcgis.com/experience/0ef2687be56940408d73ced2dfc170b6)

### Data Source
- Tennessee State Parks trail GIS data (TREC)
- USGS preliminary contours

**Expected effort:** **Low**

---

## Day 3 — Polygons
**Date:** November 3  
**Concept:** Tennessee Watersheds, HUC2 to HUC12
**Tools:** ArcGIS Pro

### Map ideas
- **Nested watersheds** — a nested polygon map descending from the HUC2 region down through HUC12 subwatersheds, with layered hillshade

### Hyperlink
- [USGS Watershed Boundary Dataset](https://prd-tnm.s3.amazonaws.com/index.html?prefix=StagedProducts/Hydrography/WBD/National/GDB/)

### Data Source
- USGS Watershed Boundary Dataset (WBD), HUC2 through HUC12

**Expected effort:** **Low**

---

## Day 4 — Clusters
**Date:** November 4  
**Concept:** Tennessee fire incident hotspots (InFORM timelapse)
**Tools:** MapLibre GL JS

### Map ideas
- **Sliding window** — a sliding-window heatmap of InFORM wildfire and prescribed-fire ignitions in Tennessee
- **Kernel density** — a kernel-density view of where incident locations cluster, animated through time
- **Two eras** — toggle between 2021–present (more complete reporting) and the full 1992–present record
- Interactive map: `2026/day-04/day-04.html`

### Hyperlink
- [InFORM Fire Occurrence Public](https://services3.arcgis.com/T4QMspbfLg3qTGWY/arcgis/rest/services/InFORM_FireOccurrence_Public/FeatureServer)

### Data Source
- NIFC / IRWIN InFORM Fire Occurrence, layer 0 Incidents
- Filter: wildfire (`WF`) and prescribed fire (`RX`) with a Tennessee point of origin

**Expected effort:** **High**

---

## Day 5 — Senses: Sight
**Date:** November 5  
**Concept:** View from the Pinnacle Mountain Fire Tower
**Tools:** Three.js; OrbitControls

### Map ideas
- **Tower pull-back** — a 3D pull-back and orbit from the fire tower's platform, with the viewshed draped on terrain
- The observer is Pinnacle Mountain Fire Tower on Buffalo Mountain, Cherokee National Forest, at 36.21712°N, 82.37060°W. An earlier coordinate, 36.20845°N 82.38204°W, sits about 1.4 km downslope of the lookout.
- Interactive map: `2026/day-05/day-05.html`

### Hyperlink
- [USGS 3DEP](https://www.usgs.gov/3d-elevation-program)

### Data Source
- USGS 3DEP elevation

**Expected effort:** **High**

---

## Day 6 — Vintage
**Date:** November 6  
**Concept:** Chattanooga Then & Now — Historic Topo Swipe Map
**Tools:** Leaflet

### Map ideas
- **1940 swipe** — swipe between a scanned 1940 USGS Chattanooga topographic sheet and a modern streets-and-places basemap
- Keep the historic sheet geographically aligned, so roads, water, and ridges can be compared directly
- Use a simple draggable divider that works in both the gallery embed and the full-page map
- Interactive map: `2026/day-06/day-06.html`

### Hyperlink
- [topoView](https://ngmdb.usgs.gov/topoview/viewer/)
- [Esri Streets](https://www.arcgis.com/home/item.html?id=e833fc01f447451f93ec0dfdfe12eed7#overview)

### Data Source
- USGS Historical Topographic Map Collection
- Esri World Street Map
- Working notes: `2026/day-06/NOTES.md`

**Expected effort:** **Moderate**

---

## Day 7 — 10 Minute Map
**Date:** November 7  
**Concept:** Pixel Chimney Tops 2 Animation (Sevier County, 2016)
**Tools:** HTML5 canvas; vanilla JavaScript

### Map ideas
- **Pixel fire** — a coarse pixel-grid animation of the 2016 Great Smoky Mountains / Chimney Tops 2 complex in Sevier County
- Seed ignitions from NIFC InFORM (Chimney Tops, Chimney Tops 2, Cobbly Nob), with stylized cellular spread and a Nov 28 blow-up toward Gatlinburg
- Set a timer for 10 minutes and stop. Do not polish afterward. The stamped build time is the proof. Pixel style keeps rendering cheap inside the timebox.
- Interactive map: `2026/day-07/day-07.html`

### Hyperlink
- [InFORM Fire Occurrence Public](https://services3.arcgis.com/T4QMspbfLg3qTGWY/arcgis/rest/services/InFORM_FireOccurrence_Public/FeatureServer)

### Data Source
- NIFC / IRWIN InFORM Fire Occurrence, layer 0 Incidents
- Working notes: `2026/day-07/NOTES.md`

**Expected effort:** **Moderate**

---

## Day 8 — Utopia
**Date:** November 8  
**Concept:** Hidden Rapids of the Tallulah River
**Tools:** Python (`py3dep`, rasterio); Leaflet

### Map ideas
- **Now vs utopia** — left is present Lake Tugalo and the dam; right is the reservoir removed and the free-flowing rivers restored. Focus point: Georgia Power Tugalo plant, 34.71396, -83.35183
- Pull a 3DEP DEM and hillshade for a bbox around Lake Tugalo / Tugalo Dam
- Mask the reservoir waterbody (NHD, OSM, or Georgia hydro)
- Carve a restored valley under the pool: interpolate a thalweg from the upstream Tallulah and Chattooga inlets down to the dam toe, using published pre-dam long-profile cues where helpful (Wenger 2022 on the lower Chattooga before Tugalo), then blend side-slopes from the surrounding DEM so the drained surface looks like a gorge
- Draw free-flowing centerlines (Tallulah, Chattooga, then Tugaloo) on the utopia side. Keep the dam and the blue pool on the now side
- Soft labels: Tugalo Dam, Lake Tugalo, Tallulah R., Chattooga R., and GA / SC if the frame needs them. Title the wish plainly, for example "Utopia: Tugalo Undammed."
- Interactive map: `2026/day-08/day-08.html`

### Hyperlink
- [USGS 3DEP](https://www.usgs.gov/3d-elevation-program)

### Data Source
- USGS 3DEP DEM and hillshade
- Reservoir footprint (NHD Waterbody, OSM, or Georgia Power/FERC project materials)
- Working notes: `2026/day-08/NOTES.md`

**Expected effort:** **High**

---

## Day 9 — Urban-rural
**Date:** November 9  
**Concept:** WUI structures in Hamilton County
**Tools:** Python (`geopandas`, `matplotlib`)

### Map ideas
- **Hamilton County WUI** — every building footprint in Hamilton County on an 11×17 landscape sheet, over a 3DEP hillshade
- The class comes from the Carlson et al. 2022 building-based WUI raster (100 m neighborhood): gold, value 1, is intermix (at least half the neighborhood is wildland vegetation); ember, value 2, is interface (within 2.4 km of a large wildland patch, with less vegetation mixed in); quiet olive, value 0, is not WUI
- Both WUI classes require at least 6.17 buildings per km². Footprints are current FEMA / Overture buildings. The class was built from 2018 Microsoft footprints and 2016 NLCD, so the note on the sheet says so
- `--neighborhood` can switch the raster to 250, 500, 750, 1000, or 1500 m. 500 m is the radius Carlson validated
- Sheet: `2026/day-09/day-09.png`

### Hyperlink
- [FEMA WUI Structures V2](https://services.arcgis.com/XG15cJAlne2vxtgt/arcgis/rest/services/WUI_Structures_V2/FeatureServer)
- [Carlson et al. 2022, 10.5066/P94BT6Q7](https://doi.org/10.5066/P94BT6Q7)

### Data Source
- FEMA WUI Structures V2, current building footprints
- Carlson, Helmers, Hawbaker, Mockrin, and Radeloff, 2022, USGS data release. Local copy: `CONUS_WUI_100m.tif` and `data_dictionary.csv`
- Hamilton County GIS county boundary
- USGS 3DEP hillshade
- Working notes: `2026/day-09/NOTES.md`. Script: `scripts/2026/build_day09_wui_map.py`

**Expected effort:** **Moderate**

---

## Day 10 — Prompting Only
**Date:** November 10  
**Concept:** AI Creates a Fictional World From Scratch: Vael Crescent Sea
**Tools:** Cursor; Grok; JavaScript; Node

### Map ideas
- **Prompted world** — use AI from start to finish, purely through prompting, to invent a fictional place with no real-world data. Document the prompt chain alongside the result
- Prompt the geography, coastlines, terrain, place names, and political boundaries, then execute the workflow the model proposes with minimal manual intervention
- **Vael** — a sphere of radius 1,250 km. The charted sheet is the continent Cairn wrapped around the Glass Mere, plus the Cinder Chain. Datum `VAEL:2026`. Longitude 0 is the Cape Orro meridian. These degrees are not WGS84
- Plate carrée is only the Day 10 drawing. Day 22 replaces it. Keep the coordinate frame, extent, and coastline geometry reusable for that projection
- Interactive chart: `2026/day-10/day-10.html`. `?still=1` is the print frame
- Rebuild the geometry with `node scripts/2026/day10_vael_export.js`

### Hyperlink
- [Vael chart](2026/day-10/day-10.html)
- [Prompt chain](2026/day-10/NOTES.md)

### Data Source
- No Earth coastline, DEM, or gazetteer. Geometry is generated
- `2026/day-10/vael-frame.json` — datum, radius, mapped extent
- `2026/day-10/vael.geojson` — coastline, realms, rivers, and places
- `assets/2026/js/vael-world.js` — generator, seed `20261110`

**Expected effort:** **Moderate**

---

## Day 11 — Senses: Sound
**Date:** November 11  
**Concept:** Where the guns were heard
**Tools:** Python (`matplotlib`); Leaflet

### Map ideas
- **Audible reach** — estimated audible reach of Civil War artillery over modern Chattanooga, for Veterans Day. Three published positions, each standing in for a field of fire, snapped to the nearest elevation cell: Chickamauga, the Brotherton House on the September 20 breakthrough (Sept 19–20, 1863); Lookout Mountain, Corput's Georgia Battery on the Point (Nov 24, 1863); Missionary Ridge, Bragg's headquarters at the center of the line (Nov 25, 1863)
- The wash is a terrain-shadowed distance proxy. On open ground it is still strong at 10 miles and fades out at 15. Downtown is about nine miles from the Chickamauga point; the cemetery is a little closer. A straight path from the middle of the field toward the city crosses the south end of Missionary Ridge, so that wash is fainter there than on open ground. Lookout cuts the reach on its far side. A ridge about 90 m above the path leaves roughly a third of the proxy. Earth curvature is included. Weather refraction is not. The proxy sheet is not a decibel
- Chattanooga National Cemetery is called out in the valley between the mountain and the ridge. Gen. George H. Thomas established it on December 25, 1863, for the Union dead of these battles
- The gallery card shows the static decibel sheet only: `2026/day-11/day-11-decibels.png`. It is 11 by 17 inches, set in Bookman Old Style (1860), with World Imagery draped on the hillshade. The sheet outlines only the Chickamauga battlefield and the national cemetery. Open ground at 10 miles is 0 dB. The relative-proxy sheet remains at `2026/day-11/day-11.png` and is not on the card. The interactive page is not linked from the gallery

### Hyperlink
- [NPS park boundary](https://services1.arcgis.com/fBc8EJBxQRMcHlei/ArcGIS/rest/services/NPS_Land_Resources_Division_Boundary_and_Tract_Data_Service/FeatureServer)

### Data Source
- NPS Land Resources Division boundary, Chickamauga and Chattanooga National Military Park, unit CHCH
- USGS 3DEP elevation
- OpenStreetMap: Chattanooga National Cemetery and the Chattanooga place node
- Esri World Imagery draped on the 3DEP hillshade for the sheet; Esri World Topo on the interactive map
- Working notes: `2026/day-11/NOTES.md`. Script: `scripts/2026/build_day11_sound.py`

**Expected effort:** **High**

---

## Day 12 — Power
**Date:** November 12  
**Concept:** Year 5 of the struggle for Ukraine
**Tools:** Python (`geopandas`, `matplotlib`); Leaflet; MapLibre

### Map ideas
- **Claim, hold, and the year** — Year 5 of the full-scale war runs from 24 February 2026 through 23 February 2027. The map covers the part of that year already elapsed, through 12 November 2026. Power is three layers from one assessed-control series
- The claim: Crimea, Sevastopol, and the whole of the Luhansk, Donetsk, Zaporizhzhia, and Kherson oblasts. The hold: territory assessed as occupied on the first day of Year 5. The year: ground that assessment shows changing hands between that day and the latest snapshot
- Ochre that remains visible is claimed and still not held. Clay passed to Russian control during Year 5. Green passed back to Ukrainian control. A redraw thinner than about 150 m stays off the change layer, so a vertex edit along the line is not painted as a gain. The build log prints that filtered area beside the unfiltered difference
- The gallery card shows `2026/day-12/day-12.png` and links the time map. Replace that PNG with the ArcGIS Pro export
- The gallery time map is MapLibre at `2026/day-12/day-12.html`. The same weeks open in GeoLibre from `2026/day-12/year5-the-claim-and-the-hold.geolibre.json`, with the time slider bound to `assess_date`

### Hyperlink
- [DeepStateMap.live](https://deepstatemap.live/)
- [cyterat/deepstate-map-data](https://github.com/cyterat/deepstate-map-data)
- [geoBoundaries](https://www.geoboundaries.org/)

### Data Source
- DeepStateMap.live occupied-area assessments, daily GeoJSON read from the `cyterat/deepstate-map-data` mirror. The sheet links the source. Raw downloads stay in `data/raw/` and are not committed
- geoBoundaries Ukraine ADM0 and ADM1 (CC BY 4.0)
- Natural Earth 50m admin-0 (public domain), for neighboring countries
- Working notes: `2026/day-12/NOTES.md`. Script: `scripts/2026/build_day12_power.py`

**Expected effort:** **High**

---

## Day 13 — Interactions
**Date:** November 13  
**Concept:** Movement of humans and borders from European conflicts
**Tools:** MapLibre

### Map ideas
- **A longer sequence** — Day 12 measured one war's claim against what was held. Day 13 places that war in a longer European sequence, from the Balkan Wars of 1912 to the invasion of Ukraine. Each frame is an interaction: where the fighting was, who was forced to move, and which border moved
- A border shift is two lines: the old border, dashed, and the new border, solid. Both flash when the frame opens. Ochre marks a new line that is still widely unrecognized. Teal arrows are flight and expulsion. Width is the order of magnitude, and marks travel the route. Deportation and genocide stay off the arrow layer
- The Ukraine frame draws the refugee total, the internal displacement, and Crimea. It links to the Day 12 time map for the claim, the hold, and the ground that changed hands. It does not redraw that front
- Gallery embed: `2026/day-13/day-13.html`

### Hyperlink
- [DeepStateMap.live](https://deepstatemap.live/)

### Data Source
- Esri World Basemap v2 vector tiles, restyled as a dark human-geography reference (land, cities, roads, boundaries)
- Published orders of magnitude for each movement, named in the notes. The Ukraine figures are UNHCR (mid-2026) and IOM (end of 2025)
- Assessed control inside Ukraine remains the Day 12 series
- Working notes: `2026/day-13/NOTES.md`. Basemap: `scripts/2026/build_day13_basemap.py`

**Expected effort:** **High**

---

## Day 14 — Borgesian Map
**Date:** November 14  
**Concept:** One oak leaf on a 1:1 scale
**Tools:** JavaScript

### Map ideas
- **The photograph is the map** — a geotagged photograph of an oak leaf on a sidewalk (`2026/day-14/borgesian-leaf.jpg`), shown at 1:1 in `2026/day-14/day-14.html`. There is no other scale: dragging pans across the slab, one centimeter of concrete to one centimeter on the screen
- The subject leaf is the one on the measured line between the 30 cm and 40 cm ticks. A point there opens a popup with *Quercus alba* and links to the Tennessee White Oak Initiative and the FEIS review
- The ground width is the camera's focus distance when the JPEG records a plausible one. Otherwise the concrete between the grass edges is taken as 4 feet. A bar on the page is meant to match a ruler, because a browser's centimeter is not always a physical centimeter. The camera is oblique, so the centimeter grid holds along that measured line and drifts toward the edges of the frame. The page does not print the photograph's coordinates
- `scripts/2026/build_day14_static_map.py` writes the gallery sheet

### Hyperlink
- [Tennessee White Oak Initiative](https://naturalresources.tennessee.edu/tennessee-white-oak-initiative/)
- [FEIS review, Quercus alba](https://research.fs.usda.gov/feis/species-reviews/quealb)

### Data Source
- The photograph `2026/day-14/borgesian-leaf.jpg`
- Working notes: `2026/day-14/NOTES.md`

**Expected effort:** **Low**

---

## Day 15 — Inside Out
**Date:** November 15  
**Concept:** North Chickamauga Creek Gorge, Inverted
**Tools:** forge3d; matplotlib

### Map ideas
- **Turned over** — invert the gorge's elevation model so the gorge walls read as peaks and the ridgelines read as a valley
- DEM of North Chickamauga Creek Gorge State Park, elevation reflected through the frame midpoint
- Sheet: `2026/day-15/day-15.png`. Script: `scripts/2026/build_day15_inside_out.py`

### Hyperlink
- [USGS 3DEP](https://www.usgs.gov/3d-elevation-program)
- [North Chickamauga Creek Gorge State Park](https://tnstateparks.com/parks/north-chickamauga)

### Data Source
- USGS 3DEP elevation for North Chickamauga Creek Gorge State Park
- Working notes: `2026/day-15/NOTES.md`

**Expected effort:** **Moderate**

---

## Day 16 — Collaborative Map
**Date:** November 16  
**Concept:** Reworking a Declassified CIA Map of Konar Valley
**Tools:** Cesium

### Map ideas
- **Konar Valley, redrawn** — a declassified CIA map of the Konar Valley, Afghanistan, reinterpreted with modern terrain
- `2026/day-16/day-16.html` is the gallery embed. Cesium draws the globe. There is no ion token
- Terrain is Esri World Elevation. Satellite mode uses Esri World Imagery. Relief mode drapes Esri World Hillshade on the same mesh, so the ridges read the way they do on the printed sheet
- The globe is clipped to the sheet's footprint. Two cameras: the whole block, and a closer pass up the valley. Relief exaggeration starts at 1.8, from a valley-floor height of 900 m
- Names are the ones printed on the sheet. Towns use published coordinates. Province labels sit in the province, not on the capital. Labels, boundaries, and major roads can each be turned off. The scale bar is ground distance
- Boundaries are geoBoundaries lines clipped to the block. Roads are OpenStreetMap motorway, trunk, and primary. Both start off. The sheet's legend says the boundary drawing is not necessarily authoritative, and these lines are a reference, not that sheet's trace
- The scan is `2026/day-16/2001-Afghanistan-Konar-Valley-3D.jpg`

### Hyperlink
- [Konar Valley globe](2026/day-16/day-16.html)

### Data Source
- CIA Cartography Center sheet 802538AI 11-01 (November 2001), in `2026/day-16/`
- Esri World Elevation (Terrain3D) and World Imagery
- Working notes: `2026/day-16/NOTES.md`

**Expected effort:** **Moderate**

---

## Day 17 — Light & Dark
**Date:** November 17  
**Concept:** Sri Chinmoy Self-Transcendence Race
**Tools:** JavaScript

### Map ideas
- **Day and night on one block** — the race's short city-block loop, run continuously day and night for over 50 days, with a light/dark treatment of the miles
- `2026/day-17/day-17.html` draws the Jamaica block (164th Place, Grand Central Parkway, 168th Street, 84th Avenue). A runner circles the certified loop while the miles count to 3,100. The block is drawn from the street centerlines, with the four street names on the loop
- Each of the 52 days runs 6 a.m. to midnight, night into daylight, then the finish opens into morning. Daylight behind the map is white, and the block stays dark. The course line brightens and thickens as the laps add up. The ring around the block is all 52 days, gold for daylight miles and blue for the miles run before sunrise or after sunset. The mileage sits on that ring

### Hyperlink
- [OpenStreetMap](https://www.openstreetmap.org)

### Data Source
- OpenStreetMap street centerlines for the Jamaica block
- Working notes: `2026/day-17/NOTES.md`

**Expected effort:** **Moderate**

---

## Day 18 — NULL
**Date:** November 18  
**Concept:** 1994 Marathon des Sables: Mauro Prosperi's 291km Off Course
**Tools:** ArcGIS Pro

### Map ideas
- **Known, then null** — the 1994 Marathon des Sables route beside Mauro Prosperi's last known position before he vanished into a sandstorm. The gap between that position and where he was found, roughly 291 km away in Algeria, is the subject. The days in between are NULL, not a reconstructed line
- `2026/day-18/day-18.png` is a static sheet of the western Sahara. Three fixes are marked. Nothing is drawn between them. The start is 30.093° N, 6.876° W, near Foum Zguid. The finish is 30.333° N, 5.835° W, at Zagora. The sandstorm left him at 27.669° N, 8.143° W, in Tindouf. Measured straight, Tindouf is 296 km from the start and 372 km from the finish. The track is null. The sheet is sand, clay, and umber

### Hyperlink
- [BBC Magazine: the man who drank his own urine](https://www.bbc.com/news/magazine-30046426)
- [The Guardian: Mauro Prosperi lost in the desert](https://www.theguardian.com/lifeandstyle/2023/jul/04/how-we-survive-mauro-prosperi-lost-desert-raw-bats-urine)

### Data Source
- Natural Earth 1:10 million coast and Algeria border
- Published race fixes named above

**Expected effort:** **Moderate**

---

## Day 19 — Senses: Smell
**Date:** November 19  
**Concept:** Distribution of Ponderosa Pine
**Tools:** ArcGIS Pro

### Map ideas
- **Range** — a range map of Ponderosa Pine across its natural distribution
- **Abundance** — a Ponderosa Pine density or abundance surface
- **The scent** — pair the distribution with a note on the vanilla/butterscotch bark scent, which is the smell connection

### Hyperlink
- [USFS FIA Bigmap](https://data.fs.usda.gov/geodata/rastergateway/bigmap/index.php)

### Data Source
- USFS FIA Bigmap

**Expected effort:** **Low**

---

## Day 20 — Hexagons
**Date:** November 20  
**Concept:** Wildfire Potential Hazard in Hexagons
**Tools:** ArcGIS Pro; Python

### Map ideas
- **Hazard hexes** — Wildfire Hazard Potential aggregated into a hex grid, so the hex pattern follows a real hazard gradient
- A hexbin comparison of hazard level across regions
- A hexagon map blending hazard score with forest cover or WUI

### Hyperlink
- [Wildfire Hazard Potential](https://research.fs.usda.gov/firelab/products/dataandtools/wildfire-hazard-potential)

### Data Source
- USFS Wildfire Hazard Potential (WHP) raster

**Expected effort:** **Moderate**

---

## Day 21 — OpenStreetMap
**Date:** November 21  
**Concept:** Who Contributes to OpenStreetMap, Per Capita
**Tools:** Python

### Map ideas
- **Contributors per capita** — a world choropleth of OSM contributors or edits per capita by country
- Compare raw contributor counts with per-capita rates
- Highlight outlier countries with unusually high or low per-capita contribution
- Pull contributor or edit statistics normalized by country population, and build a global choropleth rather than a local Tennessee map

### Hyperlink
- [OpenStreetMap](https://www.openstreetmap.org)
- [ohsomeNow country stats](https://stats.now.ohsome.org/api/stats/country)

### Data Source
- HeiGIT ohsomeNow country contributor statistics
- World Bank population
- Working notes: `2026/day-21/NOTES.md`. Script: `scripts/2026/build_day21_osm.py`

**Expected effort:** **Low**

---

## Day 22 — Projections
**Date:** November 22  
**Concept:** A New Projection for Day 10's Fictional World
**Tools:** Python

### Map ideas
- **The Mere projection** — an original projection for Vael, the world from Day 10. Distance from the center is true. Compare its distortion with standard projections of the same geometry, and put the math on the sheet
- Reuse `2026/day-10/vael-frame.json` and the generator in `assets/2026/js/vael-world.js`. Those coordinates are degrees on the Vael sphere (`VAEL:2026`, R = 1,250 km), not WGS84
- `2026/day-22/day-22.png` is the Mere projection with the land left off. Gold rings are angular distance from the center, so the radius is true distance. The ellipses are Tissot's indicatrix. The forward equations and the curve of `k = c / sin c` are on the sheet

### Hyperlink
- [Mere projection notes](2026/day-22/NOTES.md)
- [Day 10 chart](2026/day-10/day-10.html)

### Data Source
- Day 10 Vael frame and generator. No Earth dataset
- Working notes: `2026/day-22/NOTES.md`. Script: `scripts/2026/build_day22_mere.py`

**Expected effort:** **Moderate**

---

## Day 23 — Senses: Taste
**Date:** November 23  
**Concept:** Tennessee Food Exports to the World
**Tools:** Python

### Map ideas
- **Where the spirits go** — `2026/day-23/day-23.png` is a static sheet of Tennessee distilled-spirits exports in fiscal year 2025. Line width is the dollars to each of the five largest foreign buyers
- Jack Daniel's and George Dickel are marked as the two largest producers. The lines are the state total, not a brand share

### Hyperlink
- [USDA ERS, top agricultural exports by state](https://www.ers.usda.gov/media/5422/top-5-us-agricultural-export-commodities-by-state-fiscal-year.csv?v=75483)

### Data Source
- USDA ERS state agricultural export statistics, distilled spirits, fiscal year 2025
- Working notes: `2026/day-23/NOTES.md`. Script: `scripts/2026/build_day23_taste.py`

**Expected effort:** **Moderate**

---

## Day 24 — Network
**Date:** November 24  
**Concept:** Global Crypto Fund Flows
**Tools:** kepler.gl

### Map ideas
- **The thickest corridors** — `2026/day-24/day-24.html` is a tilted kepler.gl map of the five largest country-to-country flows in each of Bitcoin, Ether, USDC, and Tether, July 2023 through June 2024. Each corridor rises as a 3D arc. Thickness is billion dollars and color is the asset
- Assets that share a country pair are drawn on separate lanes. Circle area sums the corridors drawn from that country
- The static sheet is `2026/day-24/day-24.png`

### Hyperlink
- [Crypto flow map](2026/day-24/day-24.html)

### Data Source
- BIS Working Paper 1265 (Auer, Lewrick, and Paulick, May 2025), Tables 1 and 2, transcribed in the build script
- Working notes: `2026/day-24/NOTES.md`. Script: `scripts/2026/build_day24_network.py`

**Expected effort:** **High**

---

## Day 25 — Is This a Map?
**Date:** November 25  
**Concept:** A Map Made Without Mapping Software
**Tools:** Notion

### Map ideas
- **Hamilton County in a table** — the map is a Notion table. Each cell is one USGS 3DEP sample, about 1.35 km on a side, kept when the cell center falls inside the Census outline of Hamilton County. North is the top row
- Notion's own background colors run from blue below 700 feet to purple above 2,100 feet. The purple cell is Lookout Mountain, 2,116 feet. The red cells on the northwest are Walden's Ridge and Signal Mountain. The blue thread is the Tennessee River
- The gallery repeats the same cells at `2026/day-25/day-25.html`, in stronger color than Notion's swatches

### Hyperlink
- [Hamilton County elevation](https://app.notion.com/p/422592b9f5818120a7b6da1f82613e5d)

### Data Source
- USGS 3DEP elevation samples
- U.S. Census outline of Hamilton County
- Working notes: `2026/day-25/NOTES.md`

**Expected effort:** **High**

---

## Day 26 — Water
**Date:** November 26  
**Concept:** North Chickamauga Creek Gorge Watershed
**Tools:** ArcGIS Pro

### Map ideas
- **The gorge watershed** — a detailed watershed delineation for North Chickamauga Creek Gorge, with flow accumulation and stream order
- Pair the watershed with terrain and hillshade so the gorge's relief carries the sheet
- Make this the month's signature hydrology map: tightly focused, with the strongest hillshade treatment

### Hyperlink
- [USGS 3DEP](https://www.usgs.gov/3d-elevation-program)
- [USGS Watershed Boundary Dataset](https://prd-tnm.s3.amazonaws.com/index.html?prefix=StagedProducts/Hydrography/WBD/National/GDB/)

### Data Source
- USGS NHD / 3DHP hydrography
- DEM for the gorge

**Expected effort:** **High**

---

## Day 27 — New Tool
**Date:** November 27  
**Concept:** Middle Tennessee-Chickamauga watershed in forge3d
**Tools:** forge3d

### Map ideas
- **The basin, turned** — `2026/day-27/day-27.html` is a forge3d model of USGS hydrologic unit 06020001, Middle Tennessee-Chickamauga. The terrain is USGS 3DEP, cut to the Watershed Boundary Dataset polygon. Lakes, reservoirs, and NHD flowlines are a water mask on that surface
- The page turns the model; drag scrubs the orbit. The still frame is `2026/day-27/day-27.png`

### Hyperlink
- [forge3d](https://github.com/milos-agathon/forge3d)
- [USGS 3DEP](https://www.usgs.gov/3d-elevation-program)

### Data Source
- USGS 3DEP elevation
- USGS Watershed Boundary Dataset, hydrologic unit 06020001
- NHD lakes, reservoirs, and flowlines
- Working notes: `2026/day-27/NOTES.md`

**Expected effort:** **High**

---

## Day 28 — Senses: Feeling
**Date:** November 28  
**Concept:** 3D Hydro Model of Recent Nepal Flooding
**Tools:** Three.js; Python

### Map ideas
- **The wave in the valley** — `2026/day-28/day-28.html` is an oblique view of a SRTM elevation model of the Lende valley, with a 2D diffusive-wave flood routed on that surface
- The film opens on the north face of Langtang Lirung, then follows the flood downstream. The drawn water surface is 250 m above the channel, the middle of the 200–300 m wave observers reported
- A small inset traces the Lende channel on this model, from the glacier to the crossing. The run of about 100 km farther downstream stays in the caption

### Hyperlink
- [Lende valley](2026/day-28/day-28.html)

### Data Source
- SRTM elevation for the Lende valley
- USGS Landslide Hazards Program preliminary page, 2026 Nepal Debris Avalanche and Flash Flood. Observer report of a wave about 200–300 m high
- Working notes: `2026/day-28/NOTES.md`. Script: `scripts/2026/build_day28_valley.py`

**Expected effort:** **High**

---

## Day 29 — Raster
**Date:** November 29  
**Concept:** Future wildfire threat on a LANDFIRE fuel grid
**Tools:** Python

### Map ideas
- **Fuel and future burn** — `2026/day-29/day-29.html` is a 270 m raster of Tennessee. Hue is the LANDFIRE fuel group. Brightness is FSim annual large-fire burn probability for 2040–2054, from Riley et al. 2025, on a 2020 LANDFIRE landscape held still
- A second raster shows where that probability rises or falls against 2004–2018. Summed over the state, the burn probabilities come to about 23,400 acres a year under recent weather and about 20,400 under the 2047 climate. Published county means fall in 75 of 95 counties

### Hyperlink
- [Riley et al. 2025, 10.2737/RDS-2025-0006](https://doi.org/10.2737/RDS-2025-0006)

### Data Source
- LANDFIRE fuel grid
- FSim annual large-fire burn probability, Riley et al. 2025
- Working notes: `2026/day-29/NOTES.md`. Script: `scripts/2026/build_day29_raster.py`

**Expected effort:** **Moderate**

---

## Day 30 — Pen & Paper
**Date:** November 30  
**Concept:** Hand-Drawn Tennessee, Left-Handed
**Tools:** Pen and paper

### Map ideas
- **Left hand** — hand-draw a Tennessee map (state outline, rivers, cities) with the non-dominant left hand
- Keep the subject simple. The left-hand constraint is the point
- Photograph or scan the drawing as the final deliverable

### Hyperlink
- No external source. The drawing is the map

### Data Source
- No external dataset

**Expected effort:** **Low**

---

# Recommended Preparation Before November 1

The official challenge allows maps to be prepared in advance, even though the intended spirit is still to publish according to the daily theme. citehttps://30daymapchallenge.com/https://30daymapchallenge.com/2026/

## Prepare these first

### 1. Build a reusable ArcGIS Pro project
Create a project or template containing:
- Tennessee state boundary
- County boundaries
- Major rivers
- Major cities
- DEM / hillshade
- A neutral basemap
- Standard map layouts
- Your preferred fonts and text hierarchy
- Export presets

### 2. Keep the year folder organized
Repo layout under `2026/` (see `2026/README.md`):

```text
2026/
├── 30-Day-Map-Challenge-2026-Plan.md
├── images/                 # gallery finals: day-NN.png|jpg|jpeg
├── day-NN.html             # optional interactive embeds (year root)
├── 00_reference/
├── 01_points/
├── 02_lines/
├── 03_polygons/
├── 04_clusters/
├── 05_sight/
├── 06_vintage/
├── 07_10_minute/
├── 08_utopia/
├── 09_urban_rural/
├── 10_prompting_only/
├── …
└── 30_pen_paper/
```

Working notes and day-specific deps live in `NN_theme/`. Finished rasters go only in `images/`. GIS downloads stay in gitignored `data/raw/` and `data/processed/`.

### 3. Pre-identify the high-effort maps
The maps most worth preparing early are:

- **Day 5 — Sight**
- **Day 7 — 10 Minute Map**
- **Day 8 — Utopia**
- **Day 13 — Interactions**
- **Day 24 — Network**
- **Day 25 — Is This a Map?**
- **Day 26 — Water**
- **Day 27 — New tool**
- **Day 28 — Feeling**

### 4. Keep a small daily record
For each map, record:

```text
Date:
Theme:
Title:
Concept:
Data sources:
Software/tools:
Analysis:
Cartographic technique:
Time spent:
What worked:
What I would change:
Post URL:
```

This will make it much easier to produce a final recap of the challenge.

---

# Suggested Visual Strategy for the Month

Rather than making every map look identical, use a **consistent personal cartographic identity**.

### Keep consistent
- Typography
- Export dimensions
- General title placement
- Metadata / source attribution style
- Overall level of polish

### Allow to vary
- Color palettes
- Projection
- Basemap treatment
- Analytical technique
- Map orientation
- Degree of abstraction

The strongest maps should be the ones where the **visual design directly reinforces the theme**, rather than simply decorating a conventional GIS map.

---

# Priority Maps

If the month becomes difficult to sustain, prioritize these maps as likely portfolio-quality pieces:

1. **Day 5 — Sight:** 3D animated view from the Pinnacle Mountain Fire Tower
2. **Day 6 — Vintage:** Historic USGS Chattanooga topo + modern hillshade (py3dep)
3. **Day 14 — Borgesian:** One oak leaf, at the size of the leaf
4. **Day 17 — Light & Dark:** Self-Transcendence 3100, daylight and night on one Queens block
5. **Day 22 — Projections:** A newly designed map projection
6. **Day 26 — Water:** North Chickamauga Creek Gorge watershed
7. **Day 28 — Feeling:** 3D hydro model of recent Nepal flooding
8. **Day 29 — Raster:** Future large-fire odds on a LANDFIRE fuel grid

The remaining maps can provide experimentation, lighter workload, or opportunities to learn new techniques.

---

# Challenge Goal

The goal for this month should not simply be **30 maps**. A stronger goal is:

> **30 opportunities to explore different ways of seeing Tennessee through GIS and cartography.**

The month should leave a useful record of:
- stronger cartographic design,
- new GIS techniques,
- new tools,
- creative mapping approaches,
- reusable workflows,
- and several maps worth keeping as portfolio examples.
