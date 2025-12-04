import { MapContainer, TileLayer, Marker, Popup, Polyline, Tooltip } from "react-leaflet";
import { Icon, divIcon } from "leaflet";
import "leaflet/dist/leaflet.css";
import { cn } from "@/lib/utils";
import { useState } from "react";

// Fix Leaflet default icon issue
import markerIconPng from "leaflet/dist/images/marker-icon.png";
import markerIcon2xPng from "leaflet/dist/images/marker-icon-2x.png";
import markerShadowPng from "leaflet/dist/images/marker-shadow.png";

const DefaultIcon = new Icon({
  iconUrl: markerIconPng,
  iconRetinaUrl: markerIcon2xPng,
  shadowUrl: markerShadowPng,
  iconSize: [25, 41],
  iconAnchor: [12, 41],
  popupAnchor: [1, -34],
  shadowSize: [41, 41],
});

// Custom Industrial Marker Icon
const createIndustrialIcon = (color: string) => divIcon({
  className: 'bg-transparent border-none',
  html: `<div style="
    background-color: ${color};
    width: 16px;
    height: 16px;
    border-radius: 50%;
    border: 3px solid white;
    box-shadow: 0 0 10px rgba(0,0,0,0.5);
  "></div>`,
  iconSize: [16, 16],
  iconAnchor: [8, 8],
});

const locations = [
  { lat: -26.0560, lng: 29.0173, label: "Phola Plant", color: "#f59e0b" },
  { lat: -25.9419, lng: 29.1895, label: "Greenside RLT", color: "#f59e0b" },
  { lat: -26.435372270015396, lng: 29.21112215760047, label: "Isibonelo", color: "#3b82f6" },
  { lat: -25.91534884536279, lng: 29.169439706958293, label: "Landau MRD", color: "#3b82f6" },
  { lat: -25.846623707792215, lng: 29.86540228128284, label: "Umsimbithi", color: "#10b981" },
  { lat: -25.95731760936331, lng: 29.34369921534223, label: "Duvha", color: "#ef4444" },
];

const routes = [
  {
    id: 1,
    name: "Phola to Greenside",
    color: "#f59e0b",
    start: { lat: -26.0560, lng: 29.0173, label: "Phola Plant" },
    end: { lat: -25.9419, lng: 29.1895, label: "Greenside RLT" },
    description: "Hauling Coal from Phola Plant to Greenside (RLT) for Thungela Resources",
    volume: "500,000 Tons"
  },
  {
    id: 2,
    name: "Isibonelo to Landau",
    color: "#3b82f6",
    start: { lat: -26.435372270015396, lng: 29.21112215760047, label: "Isibonelo" },
    end: { lat: -25.91534884536279, lng: 29.169439706958293, label: "Landau MRD" },
    description: "Hauling Coal from Isibonelo to Landau MRD for Thungela Resources",
    volume: "150,000 Tons"
  },
  {
    id: 3,
    name: "Umsimbithi to Duvha",
    color: "#10b981",
    start: { lat: -25.846623707792215, lng: 29.86540228128284, label: "Umsimbithi" },
    end: { lat: -25.95731760936331, lng: 29.34369921534223, label: "Duvha" },
    description: "Hauling Coal for Umsimbithi Mine to Eskom Power Stations for Glencore",
    volume: "750,000 Tons"
  }
];

export function RouteMap() {
  const [activeRoute, setActiveRoute] = useState<number | null>(null);

  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="flex flex-col lg:flex-row gap-8">
          {/* Map Controls / Info */}
          <div className="lg:w-2/5 flex flex-col">
            <div className="mb-6">
              <span className="text-gray-500 font-bold uppercase tracking-widest text-sm mb-2 block">Logistical Reach</span>
              <h2 className="font-heading font-black text-3xl text-black mb-4">OPERATIONAL FOOTPRINT</h2>
              <p className="text-gray-600 text-sm">
                Our logistics network spans key mining hubs across Mpumalanga, delivering efficiency and reliability on every route.
              </p>
            </div>

            <div className="space-y-3 flex-1">
              {routes.map((route) => (
                <div 
                  key={route.id}
                  data-testid={`route-card-${route.id}`}
                  className={cn(
                    "p-4 border-l-4 cursor-pointer transition-all",
                    activeRoute === route.id ? "bg-gray-100" : "bg-gray-50"
                  )}
                  style={{ borderLeftColor: route.color }}
                  onClick={() => setActiveRoute(activeRoute === route.id ? null : route.id)}
                  onMouseEnter={() => setActiveRoute(route.id)}
                  onMouseLeave={() => setActiveRoute(null)}
                >
                  <div className="flex justify-between items-center gap-2 mb-1">
                    <h4 className="font-bold text-black text-sm">{route.name}</h4>
                    <span className="text-xs font-bold px-2 py-1 bg-white text-gray-600 whitespace-nowrap">{route.volume}</span>
                  </div>
                  <p className="text-xs text-gray-500 leading-relaxed">{route.description}</p>
                </div>
              ))}
            </div>

            {/* Legend */}
            <div className="mt-6 pt-4 border-t border-gray-200">
              <p className="text-xs text-gray-500 font-medium mb-2">LEGEND</p>
              <div className="flex flex-wrap gap-4 text-xs">
                <div className="flex items-center gap-2">
                  <span className="w-3 h-3 rounded-full bg-amber-500"></span>
                  <span className="text-gray-600">Thungela Route 1</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="w-3 h-3 rounded-full bg-blue-500"></span>
                  <span className="text-gray-600">Thungela Route 2</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="w-3 h-3 rounded-full bg-emerald-500"></span>
                  <span className="text-gray-600">Glencore Route</span>
                </div>
              </div>
            </div>
          </div>

          {/* Map Container */}
          <div className="lg:w-3/5 min-h-[400px] lg:min-h-0 overflow-hidden border border-gray-200 relative z-0">
             <MapContainer 
              center={[-26.0, 29.4]} 
              zoom={9} 
              scrollWheelZoom={true}
              zoomControl={true}
              style={{ height: "100%", width: "100%", minHeight: "400px" }}
            >
              {/* Clean satellite view */}
              <TileLayer
                attribution='&copy; Esri'
                url="https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}"
              />
              {/* Minimal roads overlay */}
              <TileLayer
                attribution=''
                url="https://server.arcgisonline.com/ArcGIS/rest/services/Reference/World_Transportation/MapServer/tile/{z}/{y}/{x}"
              />

              {/* Location markers - show tooltip on hover only */}
              {locations.map((location, index) => (
                <Marker 
                  key={`loc-${index}`}
                  position={[location.lat, location.lng]} 
                  icon={createIndustrialIcon(location.color)}
                >
                  <Tooltip direction="top" offset={[0, -10]} opacity={0.9}>
                    <span className="font-bold text-xs">{location.label}</span>
                  </Tooltip>
                </Marker>
              ))}

              {/* Route Lines */}
              {routes.map((route) => (
                <Polyline 
                  key={route.id}
                  positions={[
                    [route.start.lat, route.start.lng],
                    [route.end.lat, route.end.lng]
                  ]}
                  pathOptions={{ 
                    color: route.color, 
                    weight: activeRoute === route.id ? 5 : 3,
                    opacity: activeRoute === route.id ? 1 : 0.7,
                    dashArray: activeRoute === route.id ? '8, 8' : undefined,
                    className: activeRoute === route.id ? 'animate-dash' : ''
                  }}
                >
                  <Popup>
                    <div className="p-1">
                      <h5 className="font-bold text-sm">{route.name}</h5>
                      <p className="text-xs text-gray-600">{route.description}</p>
                      <p className="text-xs font-bold mt-1">Volume: {route.volume}</p>
                    </div>
                  </Popup>
                </Polyline>
              ))}
            </MapContainer>
          </div>
        </div>
      </div>
      
      {/* CSS for dash animation */}
      <style>{`
        @keyframes dash {
          to {
            stroke-dashoffset: -100;
          }
        }
        .animate-dash {
          animation: dash 5s linear infinite;
        }
        .leaflet-container {
          font-family: inherit;
        }
      `}</style>
    </section>
  );
}
