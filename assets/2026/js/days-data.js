// Data for the 30 Day Map Challenge gallery.
// Add a new year by appending an entry to CHALLENGE_YEARS with its 30 days,
// then drop finished exports into <year>/images/day-NN.<ext> as they're made.
// Optional `image` overrides that filename for one day.
const CHALLENGE_YEARS = {
  2026: {
    label: "2026",
    planUrl: "2026/30-Day-Map-Challenge-2026-Plan.md",
    imageDir: "2026",
    days: [
      { day: 1, date: "Nov 1", theme: "Points", concept: "Mars Caves", tool: "ArcGIS Pro, Python, JavaScript", image: "2026/day-01/day-01.png" },
      { day: 2, date: "Nov 2", theme: "Lines", concept: "Cumberland Trail Contours", tool: "ArcGIS Pro", image: "2026/day-02/day-02.png" },
      { day: 3, date: "Nov 3", theme: "Polygons", concept: "North Chickamauga Watersheds", tool: "ArcGIS Pro", image: "2026/day-03/day-03.jpg" },
      { day: 4, date: "Nov 4", theme: "Clusters", concept: "Tennessee Fire Incident Hotspots", tool: "MapLibre, InFORM", embed: "2026/day-04/day-04.html" },
      { day: 5, date: "Nov 5", theme: "Senses: Sight", concept: "View from the Cherokee Fire Tower", tool: "Three.js, USGS 3DEP", embed: "2026/day-05/day-05.html", image: "2026/day-05/day-05.png" },
      { day: 6, date: "Nov 6", theme: "Vintage", concept: "Chattanooga Then & Now", tool: "Leaflet, USGS HTMC, Esri World Street Map", embed: "2026/day-06/day-06.html", image: "2026/day-06/day-06.png" },
      { day: 7, date: "Nov 7", theme: "10 Minute Map", concept: "Chimney Tops 2 Pixel Fire (Sevier Co. 2016)", tool: "HTML canvas", embed: "2026/day-07/day-07.html" },
      { day: 8, date: "Nov 8", theme: "Utopia", concept: "Hidden Rapids of the Tallulah River", tool: "Python, Leaflet, 3DEP", embed: "2026/day-08/day-08.html", image: "2026/day-08/day-08.png" },
      { day: 9, date: "Nov 9", theme: "Urban-Rural", concept: "WUI Structures in Hamilton County", tool: "Python, USGS WUI, FEMA", image: "2026/day-09/day-09.png" },
      { day: 10, date: "Nov 10", theme: "Prompting Only", concept: "Vael: The Crescent Sea", tool: "Cursor, Grok, JavaScript", embed: "2026/day-10/day-10.html" },
      { day: 11, date: "Nov 11", theme: "Senses: Sound", concept: "Cannons of the Chattanooga Campaign", tool: "Python", image: "2026/day-11/day-11-decibels.png" },
      { day: 12, date: "Nov 12", theme: "Power", concept: "Year 5 for the Struggle over Ukraine", tool: "ArcGIS Pro", page: "2026/day-12/day-12.html", image: "2026/day-12/day-12.png" },
      { day: 13, date: "Nov 13", theme: "Interactions", concept: "Movements of People and Borders from European Conflicts", tool: "MapLibre", embed: "2026/day-13/day-13.html" },
      { day: 14, date: "Nov 14", theme: "Borgesian Map", concept: "1:1 Scale of an Oak Leaf", tool: "JavaScript", embed: "2026/day-14/day-14.html", image: "2026/day-14/day-14.jpg" },
      { day: 15, date: "Nov 15", theme: "Inside Out", concept: "Inverted Elevation of North Chickamauga Creek Gorge", tool: "forge3d, matplotlib", image: "2026/day-15/day-15.png" },
      { day: 16, date: "Nov 16", theme: "Collaborative Map", concept: "Afghanistan's Konar Valley, CIA 2001", tool: "Cesium", embed: "2026/day-16/day-16.html" },
      { day: 17, date: "Nov 17", theme: "Light & Dark", concept: "Self-Transcendence 3100 Mile Race", tool: "JavaScript, OpenStreetMap", embed: "2026/day-17/day-17.html" },
      { day: 18, date: "Nov 18", theme: "NULL", concept: "1994 Null route along the Marathon des Sables, Morroco and Algeria", tool: "ArcGIS Pro", image: "2026/day-18/day-18.png" },
      { day: 19, date: "Nov 19", theme: "Senses: Smell", concept: "Distribution of Ponderosa Pine's Intoxicating Scent", tool: "ArcGIS Pro, FIA BIGMAP", image: "2026/day-19/day-19.png" },
      { day: 20, date: "Nov 20", theme: "Hexagons", concept: "Tennessee Wildfire Hazard Potential", tool: "ArcGIS Pro, Python", image: "2026/day-20/day-20.png" },
      { day: 21, date: "Nov 21", theme: "OpenStreetMap", concept: "Contributing Countries to OpenStreetMap, Per Capita", tool: "Python", image: "2026/day-21/day-21.png" },
      { day: 22, date: "Nov 22", theme: "Projections", concept: "The Mere projection of Vael", tool: "Python", image: "2026/day-22/day-22.png" },
      { day: 23, date: "Nov 23", theme: "Senses: Taste", concept: "Tennessee Distilled Spirits Exports", tool: "Python", image: "2026/day-23/day-23.png" },
      { day: 24, date: "Nov 24", theme: "Network", concept: "Crypto Flow Networks to and from the US", tool: "kepler.gl", embed: "2026/day-24/day-24.html", image: "2026/day-24/day-24.png" },
      { day: 25, date: "Nov 25", theme: "Is this a map?", concept: "Hamilton County Elevation in Notion", tool: "Notion", embed: "2026/day-25/day-25.html", page: "https://app.notion.com/p/422592b9f5818120a7b6da1f82613e5d", pageLabel: "Notion table" },
      { day: 26, date: "Nov 26", theme: "Water", concept: "Middle Tennessee-Chickamauga Watershed", tool: "ArcGIS Pro", image: "2026/day-26/day-26.png" },
      { day: 27, date: "Nov 27", theme: "New Tool", concept: "Middle Tennessee-Chickamauga Watershed Re-made", tool: "forge3d", embed: "2026/day-27/day-27.html", image: "2026/day-27/day-27.png" },
      { day: 28, date: "Nov 28", theme: "Senses: Feeling", concept: "2026 Floods in Nepal", tool: "Three.js", embed: "2026/day-28/day-28.html" },
      { day: 29, date: "Nov 29", theme: "Raster", concept: "Tennessee Wildfire Models Under a 2047 Climate", tool: "Python, LANDFIRE, FSim", embed: "2026/day-29/day-29.html", image: "2026/day-29/day-29.png" },
      { day: 30, date: "Nov 30", theme: "Pen & Paper", concept: "When I am POTUS", tool: "Pilot G-2 pens with my left hand", image: "2026/day-30/day-30.jpg" }
    ]
  }
};
