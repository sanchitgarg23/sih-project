import { useEffect, useRef } from "react";
import L from "leaflet";
import { MapContainer, TileLayer, Marker, Popup, Polyline, useMap } from "react-leaflet";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { MapPin, Bus, Navigation2, ZoomIn, ZoomOut, Locate } from "lucide-react";
import "leaflet/dist/leaflet.css";

// Fix for default markers in react-leaflet
delete (L.Icon.Default.prototype as any)._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon-2x.png",
  iconUrl: "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png",
  shadowUrl: "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png",
});

interface BusLocation {
  id: string;
  lat: number;
  lng: number;
  route: string;
  occupancy: number;
  capacity: number;
  speed: number;
  status: "on-time" | "delayed" | "early";
  nextStop: string;
}

interface InteractiveMapProps {
  buses: BusLocation[];
  center?: [number, number];
  zoom?: number;
  height?: string;
  showControls?: boolean;
}

// Custom bus icon
const createBusIcon = (occupancy: number, capacity: number, status: string) => {
  const percentage = (occupancy / capacity) * 100;
  let color = "#22c55e"; // success
  if (percentage >= 90) color = "#ef4444"; // destructive
  else if (percentage >= 70) color = "#f59e0b"; // warning

  let statusColor = "#3b82f6"; // primary
  if (status === "delayed") statusColor = "#ef4444";
  else if (status === "early") statusColor = "#22c55e";

  return L.divIcon({
    html: `
      <div style="
        width: 24px;
        height: 24px;
        background: ${color};
        border: 3px solid white;
        border-radius: 50%;
        box-shadow: 0 2px 8px rgba(0,0,0,0.3);
        display: flex;
        align-items: center;
        justify-content: center;
        position: relative;
      ">
        <svg width="12" height="12" viewBox="0 0 24 24" fill="white">
          <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"/>
        </svg>
        <div style="
          position: absolute;
          top: -2px;
          right: -2px;
          width: 8px;
          height: 8px;
          background: ${statusColor};
          border: 1px solid white;
          border-radius: 50%;
        "></div>
      </div>
    `,
    className: "custom-bus-icon",
    iconSize: [24, 24],
    iconAnchor: [12, 12],
  });
};

// Map controls component
const MapControls = () => {
  const map = useMap();

  const zoomIn = () => map.zoomIn();
  const zoomOut = () => map.zoomOut();
  const centerMap = () => {
    // Center on Punjab region
    map.setView([31.1471, 75.3412], 8);
  };

  return (
    <div className="absolute top-4 right-4 z-[1000] flex flex-col gap-2">
      <Button size="sm" variant="secondary" onClick={zoomIn}>
        <ZoomIn className="h-4 w-4" />
      </Button>
      <Button size="sm" variant="secondary" onClick={zoomOut}>
        <ZoomOut className="h-4 w-4" />
      </Button>
      <Button size="sm" variant="secondary" onClick={centerMap}>
        <Locate className="h-4 w-4" />
      </Button>
    </div>
  );
};

const InteractiveMap = ({
  buses,
  center = [31.1471, 75.3412], // Punjab center
  zoom = 8,
  height = "400px",
  showControls = true,
}: InteractiveMapProps) => {
  // Sample route coordinates for Punjab
  const routeCoordinates = [
    [
      [31.3260, 75.5762], // Jalandhar
      [31.6340, 74.8723], // Amritsar
    ],
    [
      [30.9010, 75.8573], // Ludhiana
      [30.7333, 76.7794], // Chandigarh
    ],
    [
      [31.6340, 74.8723], // Amritsar
      [32.2733, 75.3412], // Pathankot
    ],
  ];

  const getOccupancyColor = (occupancy: number, capacity: number) => {
    const percentage = (occupancy / capacity) * 100;
    if (percentage < 70) return "success";
    if (percentage < 90) return "secondary";
    return "destructive";
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case "on-time": return "default";
      case "delayed": return "destructive";
      case "early": return "secondary";
      default: return "outline";
    }
  };

  return (
    <Card className="w-full">
      <CardHeader>
        <CardTitle className="flex items-center space-x-2">
          <MapPin className="h-5 w-5 text-primary" />
          <span>Live Bus Tracking Map</span>
          <Badge variant="secondary" className="ml-auto">
            {buses.length} Active Buses
          </Badge>
        </CardTitle>
      </CardHeader>
      <CardContent className="p-0">
        <div className="relative" style={{ height }}>
          <MapContainer
            center={center}
            zoom={zoom}
            style={{ height: "100%", width: "100%" }}
            className="rounded-b-lg"
          >
            <TileLayer
              attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
              url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
            />
            
            {/* Route lines */}
            {routeCoordinates.map((route, index) => (
              <Polyline
                key={index}
                positions={route}
                color="#3b82f6"
                weight={3}
                opacity={0.7}
                dashArray="10, 10"
              />
            ))}

            {/* Bus markers */}
            {buses.map((bus) => (
              <Marker
                key={bus.id}
                position={[bus.lat, bus.lng]}
                icon={createBusIcon(bus.occupancy, bus.capacity, bus.status)}
              >
                <Popup>
                  <div className="p-2 min-w-[200px]">
                    <div className="flex items-center justify-between mb-2">
                      <span className="font-semibold">{bus.id}</span>
                      <Badge variant={getStatusColor(bus.status) as any}>
                        {bus.status}
                      </Badge>
                    </div>
                    <p className="text-sm text-gray-600 mb-2">{bus.route}</p>
                    
                    <div className="space-y-1 text-xs">
                      <div className="flex justify-between">
                        <span>Occupancy:</span>
                        <Badge variant={getOccupancyColor(bus.occupancy, bus.capacity) as any}>
                          {bus.occupancy}/{bus.capacity}
                        </Badge>
                      </div>
                      <div className="flex justify-between">
                        <span>Speed:</span>
                        <span className="font-medium">{bus.speed} km/h</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Next Stop:</span>
                        <span className="font-medium">{bus.nextStop}</span>
                      </div>
                    </div>
                  </div>
                </Popup>
              </Marker>
            ))}

            {showControls && <MapControls />}
          </MapContainer>
        </div>
      </CardContent>
    </Card>
  );
};

export default InteractiveMap;
