// Builds the background map from Natural Earth data (world-atlas) -> src/data/world-map.json
import { readFileSync, writeFileSync } from "node:fs";
import { feature, mesh } from "topojson-client";
import { geoNaturalEarth1, geoPath, geoGraticule } from "d3-geo";

const TEHRAN = { lat: 35.6892, lon: 51.389 };
const W = 1600, H = 900;
const topo = JSON.parse(readFileSync("node_modules/world-atlas/countries-110m.json", "utf8"));
const geoms = topo.objects.countries.geometries.filter((g) => g.id !== "010"); // drop Antarctica
const world = { type: "GeometryCollection", geometries: geoms };
const iran = feature(topo, { type: "GeometryCollection", geometries: geoms.filter((g) => g.id === "364") });

// Rotate so Iran sits at the centre, enlarge so the map always covers the screen.
const p = geoNaturalEarth1().rotate([-53, 0]).fitSize([W * 1.3, H * 1.3], { type: "Sphere" });
const t0 = p([TEHRAN.lon, TEHRAN.lat]);
const [tx, ty] = p.translate();
p.translate([tx + W / 2 - t0[0], ty + H / 2 - t0[1]]);
const tehran = p([TEHRAN.lon, TEHRAN.lat]);

const path = geoPath(p).digits(1);
const out = {
  viewBox: [W, H],
  tehran: tehran.map((n) => +n.toFixed(2)),
  borders: path(mesh(topo, world)),
  iran: path(iran),
  graticule: path(geoGraticule().step([30, 30])()),
};
writeFileSync("src/data/world-map.json", JSON.stringify(out));
const back = p.invert(tehran);
console.log("Tehran pixel:", out.tehran, "| inverse check lon/lat:", back.map((n) => +n.toFixed(4)));
console.log("size KB:", (JSON.stringify(out).length / 1024).toFixed(0));
