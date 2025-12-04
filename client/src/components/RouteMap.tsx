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
  { lat: -26.435372270015396, lng: 29.21112215760047, label: "Isibonelo Coal Mine", color: "#3b82f6" },
  { lat: -25.91534884536279, lng: 29.169439706958293, label: "Landau MRD", color: "#3b82f6" },
  { lat: -25.846623707792215, lng: 29.86540228128284, label: "Umsimbithi Mine", color: "#10b981" },
  { lat: -25.909646040580206, lng: 28.91527772883556, label: "Kusile Power Station", color: "#ef4444" },
  { lat: -26.08966068731775, lng: 28.96724703253338, label: "Kendal Power Station", color: "#ef4444" },
  { lat: -25.95731760936331, lng: 29.34369921534223, label: "Duvha Power Station", color: "#ef4444" },
  { lat: -26.199215914935703, lng: 29.01072340184891, label: "Zibulo Colliery", color: "#8b5cf6" },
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
    start: { lat: -26.435372270015396, lng: 29.21112215760047, label: "Isibonelo Coal Mine" },
    end: { lat: -25.91534884536279, lng: 29.169439706958293, label: "Landau MRD" },
    description: "Hauling Coal from Isibonelo to Landau MRD for Thungela Resources",
    volume: "150,000 Tons"
  },
  {
    id: 3,
    name: "Umsimbithi to Eskom",
    color: "#ef4444",
    start: { lat: -25.846623707792215, lng: 29.86540228128284, label: "Umsimbithi Mine" },
    end: { lat: -25.95731760936331, lng: 29.34369921534223, label: "Duvha Power Station" },
    description: "Hauling Coal for Umsimbithi Mine to Eskom Power Stations for Glencore",
    volume: "750,000 Tons"
  },
  {
    id: 4,
    name: "Zibulo Operations",
    color: "#8b5cf6",
    start: { lat: -26.199215914935703, lng: 29.01072340184891, label: "Zibulo Colliery" },
    end: { lat: -25.909646040580206, lng: 28.91527772883556, label: "Kusile Power Station" },
    description: "Coal transport from Zibulo Colliery to Kusile Power Station",
    volume: "300,000 Tons"
  }
];

export function RouteMap() {
  const [activeRoute, setActiveRoute] = useState<number | null>(null);

  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="flex flex-col md:flex-row gap-12">
          {/* Map Controls / Info */}
          <div className="md:w-1/3 space-y-6">
            <div className="mb-8">
              <span className="text-secondary font-bold uppercase tracking-widest text-sm mb-2 block">Logistical Reach</span>
              <h2 className="font-heading font-black text-3xl text-primary mb-4">OPERATIONAL FOOTPRINT</h2>
              <p className="text-gray-600">
                Our logistics network spans key mining hubs across Mpumalanga, delivering efficiency and reliability on every route.
              </p>
            </div>

            <div className="space-y-4">
              {routes.map((route) => (
                <div 
                  key={route.id}
                  className={cn(
                    "p-4 rounded-lg border-l-4 cursor-pointer transition-all hover:shadow-md",
                    activeRoute === route.id ? "bg-gray-50 shadow-md" : "bg-white border-gray-200"
                  )}
                  style={{ borderLeftColor: route.color }}
                  onClick={() => setActiveRoute(activeRoute === route.id ? null : route.id)}
                  onMouseEnter={() => setActiveRoute(route.id)}
                >
                  <div className="flex justify-between items-start mb-2">
                    <h4 className="font-bold text-primary">{route.name}</h4>
                    <span className="text-xs font-bold px-2 py-1 bg-gray-200 rounded text-gray-600">{route.volume}</span>
                  </div>
                  <p className="text-xs text-gray-500">{route.description}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Map Container */}
          <div className="md:w-2/3 h-[500px] rounded-xl overflow-hidden shadow-2xl border-4 border-white relative z-0">
             <MapContainer 
              center={[-26.15, 29.5]} 
              zoom={9} 
              scrollWheelZoom={false} 
              style={{ height: "100%", width: "100%" }}
            >
              {/* Satellite view using ESRI World Imagery */}
              <TileLayer
                attribution='&copy; Tiles &copy; Esri'
                url="https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}"
              />
              {/* Streets/Roads overlay */}
              <TileLayer
                attribution='&copy; Tiles &copy; Esri'
                url="https://server.arcgisonline.com/ArcGIS/rest/services/Reference/World_Transportation/MapServer/tile/{z}/{y}/{x}"
              />
              {/* Labels layer for satellite view */}
              <TileLayer
                attribution='&copy; Tiles &copy; Esri'
                url="https://server.arcgisonline.com/ArcGIS/rest/services/Reference/World_Boundaries_and_Places/MapServer/tile/{z}/{y}/{x}"
              />

              {/* All location markers */}
              {locations.map((location, index) => (
                <Marker 
                  key={`loc-${index}`}
                  position={[location.lat, location.lng]} 
                  icon={createIndustrialIcon(location.color)}
                >
                  <Tooltip direction="top" offset={[0, -10]} opacity={1} permanent>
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
                    weight: activeRoute === route.id ? 6 : 3,
                    opacity: activeRoute === route.id ? 1 : 0.6,
                    dashArray: activeRoute === route.id ? '10, 10' : undefined,
                    className: activeRoute === route.id ? 'animate-dash' : ''
                  }}
                >
                  <Popup>
                    <div className="p-2">
                      <h5 className="font-bold">{route.name}</h5>
                      <p className="text-xs">{route.description}</p>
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
      `}</style>
    </section>
  );
}
