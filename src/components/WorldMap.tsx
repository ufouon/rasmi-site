import map from "../data/world-map.json";

/** Full-screen background: Natural Earth borders, Iran centred, Tehran marker positioned on the capital. */
export default function WorldMap() {
  const [w, h] = map.viewBox;
  // The map artwork is centered on Iran; this point aligns the marker with the user's indicated white point on the map.
  const [x, y] = [809, 455];
  return (
    <div className="map-bg" aria-hidden="true">
      <svg viewBox={`0 0 ${w} ${h}`} preserveAspectRatio="xMidYMid slice" focusable="false">
        <defs>
          <radialGradient id="tehran-glow">
            <stop offset="0" stopColor="#ff2d3d" stopOpacity=".55" />
            <stop offset="1" stopColor="#ff2d3d" stopOpacity="0" />
          </radialGradient>
        </defs>
        <path d={map.graticule} className="map-grid" />
        <path d={map.borders} className="map-line" />
        <path d={map.iran} className="map-iran" />
        <g transform={`translate(${x} ${y})`}>
          <circle r="22" fill="url(#tehran-glow)" className="t-glow" />
          <circle r="4" className="t-ring" />
          <circle r="4" className="t-ring t-ring-2" />
          <circle r="3.4" className="t-core" />
        </g>
      </svg>
      <div className="map-vignette" />
    </div>
  );
}
