import InteractiveMap from "./InteractiveMap";

const MapView = () => {
  const mockBuses = [
    {
      id: "PB-2501",
      lat: 31.326,
      lng: 75.5762,
      route: "Jalandhar → Amritsar",
      occupancy: 68,
      capacity: 80,
      speed: 45,
      status: "on-time" as const,
      nextStop: "Golden Temple",
    },
    {
      id: "PB-1847",
      lat: 30.901,
      lng: 75.8573,
      route: "Ludhiana → Chandigarh",
      occupancy: 36,
      capacity: 80,
      speed: 55,
      status: "early" as const,
      nextStop: "ISBT Sector-17",
    },
    {
      id: "PB-3921",
      lat: 31.634,
      lng: 74.8723,
      route: "Amritsar → Pathankot",
      occupancy: 76,
      capacity: 80,
      speed: 35,
      status: "delayed" as const,
      nextStop: "Gurdaspur Junction",
    },
    {
      id: "CH-5623",
      lat: 30.7333,
      lng: 76.7794,
      route: "Chandigarh → Patiala",
      occupancy: 49,
      capacity: 80,
      speed: 50,
      status: "on-time" as const,
      nextStop: "Rajpura Bus Stand",
    },
  ];

  return (
    <div className="lg:col-span-2">
      <InteractiveMap buses={mockBuses} height="320px" showControls={true} />
    </div>
  );
};

export default MapView;
