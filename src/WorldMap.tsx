import { useState } from "react";
import { ComposableMap, Geographies, Geography, Marker } from "react-simple-maps";

const geoUrl = "https://cdn.jsdelivr.net/npm/world-atlas@2/countries-110m.json";

// City dataset
const cities = [
  { name: "Boston", coordinates: [-71.0589, 42.3601], category: "Hacks 2025" },
  { name: "New York", coordinates: [-74.006, 40.7128], category: "Hacks 2025" },
  { name: "San Francisco", coordinates: [-122.4194, 37.7749], category: "Hacks 2025" },
  { name: "Barcelona", coordinates: [2.1734, 41.3851], category: "Hacks 2025" },
  { name: "Cologne", coordinates: [6.9603, 50.9375], category: "Hacks 2025" },

  { name: "Lisbon", coordinates: [-9.139, 38.7169], category: "Community Hacks" },
  { name: "Stockholm", coordinates: [18.0686, 59.3293], category: "Community Hacks" },
  { name: "Istanbul", coordinates: [28.9784, 41.0082], category: "Community Hacks" },
  { name: "Orlando", coordinates: [-81.3792, 28.5383], category: "Community Hacks" },
  { name: "New York", coordinates: [-74.006, 40.7128], category: "Community Hacks" },
];

const categories = ["Hacks 2025", "Community Hacks"];

export default function WorldMap() {
  const [activeCategory, setActiveCategory] = useState<string | null>(null);

  return (
    <div className="flex flex-col items-center gap-4">
      {/* Add animation style */}
      <style>{`
        .blink {
          animation: blinkAnim 500ms infinite alternate;
        }
        @keyframes blinkAnim {
          0% { r: 3; opacity: 0.5; }
          100% { r: 8; opacity: 1; }
        }
      `}</style>

      <ComposableMap
        projection="geoNaturalEarth1"
        projectionConfig={{ scale: 160 }}
        width={800}
        height={400}
      >
        {/* Dotted background */}
        <defs>
          <pattern id="dots" patternUnits="userSpaceOnUse" width={8} height={8}>
            <circle cx={2} cy={2} r={1.5} fill="gray" />
          </pattern>
        </defs>

        {/* Countries remain dotted */}
        <Geographies geography={geoUrl}>
          {({ geographies }) =>
            geographies.map((geo) => (
              <Geography
                key={geo.rsmKey}
                geography={geo}
                fill="url(#dots)"
                stroke="#fff"
                strokeWidth={0.5}
                style={{
                  default: { outline: "none" },
                  hover: { outline: "none" },
                  pressed: { outline: "none" },
                }}
              />
            ))
          }
        </Geographies>

        {/* City markers */}
        {cities.map(({ name, coordinates, category }) => {
          const isActive = activeCategory === category;

          return (
            <Marker key={name + category} coordinates={coordinates as [number, number]}>
              <circle
                r={5}
                fill={isActive ? "tomato" : "gray"}
                stroke="#fff"
                strokeWidth={1}
                className={isActive ? "blink" : ""}
              />
              <text
                textAnchor="middle"
                y={-10}
                style={{ fontSize: 10, fill: "#333" }}
              >
                {name}
              </text>
            </Marker>
          );
        })}
      </ComposableMap>

      {/* Legend */}
      <div className="flex gap-6">
        {categories.map((cat) => (
          <div
            key={cat}
            className="cursor-pointer px-3 py-1 rounded-lg border hover:bg-gray-100"
            onMouseEnter={() => setActiveCategory(cat)}
            onMouseLeave={() => setActiveCategory(null)}
          >
            {cat}
          </div>
        ))}
      </div>
    </div>
  );
}
