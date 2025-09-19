import { useState, useMemo } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import InteractiveMap from "@/components/InteractiveMap";
import SearchAndFilter from "@/components/SearchAndFilter";
import { useWebSocket } from "@/hooks/useWebSocket";
import {
  MapPin,
  Search,
  Filter,
  Navigation,
  Users,
  Clock,
  AlertTriangle,
  Zap,
  Bus,
  Wifi,
  WifiOff,
  Activity,
} from "lucide-react";

const LiveTracking = () => {
  const [selectedBus, setSelectedBus] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [activeFilters, setActiveFilters] = useState<Record<string, string[]>>({
    status: [],
    routes: [],
    occupancy: [],
  });
  const [sortBy, setSortBy] = useState("name");
  const [sortOrder, setSortOrder] = useState<"asc" | "desc">("asc");

  // Real-time data
  const { getAllBusUpdates, isConnected } = useWebSocket();
  const realTimeBuses = getAllBusUpdates();

  // Convert real-time data to expected format, or use mock data as fallback
  const mockBuses = [
    {
      id: "PB-2501",
      route: "Jalandhar → Amritsar",
      currentLocation: "Near Golden Temple",
      occupancy: 85,
      capacity: 80,
      speed: 45,
      eta: "12 min",
      status: "on-time",
      lat: 31.634,
      lng: 74.8723,
      nextStops: ["Golden Temple", "Amritsar Bus Stand", "Ram Tirath"],
    },
    {
      id: "PB-1847",
      route: "Ludhiana → Chandigarh",
      currentLocation: "Rajpura Bypass",
      occupancy: 45,
      capacity: 80,
      speed: 55,
      eta: "8 min",
      status: "early",
      lat: 30.901,
      lng: 75.8573,
      nextStops: ["ISBT Sector-17", "PGI Chandigarh", "Sector-43"],
    },
    {
      id: "PB-3921",
      route: "Amritsar → Pathankot",
      currentLocation: "Gurdaspur Junction",
      occupancy: 95,
      capacity: 80,
      speed: 35,
      eta: "15 min",
      status: "delayed",
      lat: 32.0367,
      lng: 75.4056,
      nextStops: ["Pathankot Cantt", "Pathankot Bus Stand"],
    },
    {
      id: "CH-5623",
      route: "Chandigarh → Patiala",
      currentLocation: "Rajpura Market",
      occupancy: 62,
      capacity: 80,
      speed: 50,
      eta: "5 min",
      status: "on-time",
      lat: 30.7333,
      lng: 76.7794,
      nextStops: ["Patiala Bus Stand", "Sheran Wala Gate"],
    },
  ];

  // Use real-time data if available, otherwise fall back to mock data
  const liveBuses =
    realTimeBuses.length > 0
      ? realTimeBuses.map((bus) => ({
          id: bus.id,
          route: `Route ${bus.id}`,
          currentLocation: bus.nextStop,
          occupancy: bus.occupancy,
          capacity: bus.capacity,
          status: bus.status,
          nextStop: bus.nextStop,
          estimatedArrival: bus.estimatedArrival,
          lat: bus.location.lat,
          lng: bus.location.lng,
          speed: bus.location.speed,
          heading: bus.location.heading,
        }))
      : mockBuses;

  const getOccupancyColor = (occupancy: number, capacity: number) => {
    const percentage = (occupancy / capacity) * 100;
    if (percentage < 70) return "success";
    if (percentage < 90) return "warning";
    return "destructive";
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case "on-time":
        return "success";
      case "delayed":
        return "destructive";
      case "early":
        return "default";
      default:
        return "secondary";
    }
  };

  // Filter options
  const filterOptions = {
    status: [
      {
        id: "on-time",
        label: "On Time",
        value: "on-time",
        count: liveBuses.filter((b) => b.status === "on-time").length,
      },
      {
        id: "delayed",
        label: "Delayed",
        value: "delayed",
        count: liveBuses.filter((b) => b.status === "delayed").length,
      },
      {
        id: "early",
        label: "Early",
        value: "early",
        count: liveBuses.filter((b) => b.status === "early").length,
      },
    ],
    routes: [
      {
        id: "jalandhar-amritsar",
        label: "Jalandhar → Amritsar",
        value: "Jalandhar → Amritsar",
        count: liveBuses.filter((b) => b.route.includes("Jalandhar")).length,
      },
      {
        id: "ludhiana-chandigarh",
        label: "Ludhiana → Chandigarh",
        value: "Ludhiana → Chandigarh",
        count: liveBuses.filter((b) => b.route.includes("Ludhiana")).length,
      },
      {
        id: "amritsar-pathankot",
        label: "Amritsar → Pathankot",
        value: "Amritsar → Pathankot",
        count: liveBuses.filter((b) => b.route.includes("Pathankot")).length,
      },
      {
        id: "chandigarh-patiala",
        label: "Chandigarh → Patiala",
        value: "Chandigarh → Patiala",
        count: liveBuses.filter((b) => b.route.includes("Patiala")).length,
      },
    ],
    occupancy: [
      {
        id: "low",
        label: "Low (0-50%)",
        value: "low",
        count: liveBuses.filter((b) => (b.occupancy / b.capacity) * 100 < 50)
          .length,
      },
      {
        id: "medium",
        label: "Medium (50-80%)",
        value: "medium",
        count: liveBuses.filter(
          (b) =>
            (b.occupancy / b.capacity) * 100 >= 50 &&
            (b.occupancy / b.capacity) * 100 < 80
        ).length,
      },
      {
        id: "high",
        label: "High (80-100%)",
        value: "high",
        count: liveBuses.filter((b) => (b.occupancy / b.capacity) * 100 >= 80)
          .length,
      },
    ],
  };

  // Filtered and sorted buses
  const filteredBuses = useMemo(() => {
    let filtered = liveBuses.filter((bus) => {
      // Text search
      const matchesSearch =
        bus.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
        bus.route.toLowerCase().includes(searchQuery.toLowerCase()) ||
        bus.currentLocation.toLowerCase().includes(searchQuery.toLowerCase());

      if (!matchesSearch) return false;

      // Status filter
      if (
        activeFilters.status.length > 0 &&
        !activeFilters.status.includes(bus.status)
      ) {
        return false;
      }

      // Route filter
      if (
        activeFilters.routes.length > 0 &&
        !activeFilters.routes.some((route) =>
          bus.route.includes(route.split(" → ")[0])
        )
      ) {
        return false;
      }

      // Occupancy filter
      if (activeFilters.occupancy.length > 0) {
        const occupancyPercent = (bus.occupancy / bus.capacity) * 100;
        const matchesOccupancy = activeFilters.occupancy.some((level) => {
          switch (level) {
            case "low":
              return occupancyPercent < 50;
            case "medium":
              return occupancyPercent >= 50 && occupancyPercent < 80;
            case "high":
              return occupancyPercent >= 80;
            default:
              return false;
          }
        });
        if (!matchesOccupancy) return false;
      }

      return true;
    });

    // Sort
    filtered.sort((a, b) => {
      let aValue, bValue;

      switch (sortBy) {
        case "name":
          aValue = a.id;
          bValue = b.id;
          break;
        case "occupancy":
          aValue = (a.occupancy / a.capacity) * 100;
          bValue = (b.occupancy / b.capacity) * 100;
          break;
        case "status":
          aValue = a.status;
          bValue = b.status;
          break;
        case "route":
          aValue = a.route;
          bValue = b.route;
          break;
        default:
          aValue = a.id;
          bValue = b.id;
      }

      if (typeof aValue === "string" && typeof bValue === "string") {
        return sortOrder === "asc"
          ? aValue.localeCompare(bValue)
          : bValue.localeCompare(aValue);
      } else {
        return sortOrder === "asc"
          ? (aValue as number) - (bValue as number)
          : (bValue as number) - (aValue as number);
      }
    });

    return filtered;
  }, [liveBuses, searchQuery, activeFilters, sortBy, sortOrder]);

  const handleFilterChange = (category: string, values: string[]) => {
    setActiveFilters((prev) => ({
      ...prev,
      [category]: values,
    }));
  };

  const handleSortChange = (
    newSortBy: string,
    newSortOrder: "asc" | "desc"
  ) => {
    setSortBy(newSortBy);
    setSortOrder(newSortOrder);
  };

  return (
    <div className="p-6 space-y-8">
      <div className="space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div className="space-y-1">
            <h1 className="text-3xl font-bold text-foreground">
              Live Bus Tracking
            </h1>
            <p className="text-muted-foreground">
              Real-time monitoring of all active buses
            </p>
          </div>

          <div className="flex items-center gap-3">
            {isConnected ? (
              <>
                <Wifi className="h-5 w-5 text-green-500" />
                <span className="text-sm font-medium text-green-700">
                  Live Data
                </span>
                <Badge variant="secondary" className="flex items-center gap-1">
                  <Activity className="h-3 w-3" />
                  {realTimeBuses.length} buses
                </Badge>
              </>
            ) : (
              <>
                <WifiOff className="h-5 w-5 text-red-500" />
                <span className="text-sm font-medium text-red-700">
                  Mock Data
                </span>
              </>
            )}
          </div>
        </div>

        <SearchAndFilter
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
          filters={filterOptions}
          activeFilters={activeFilters}
          onFilterChange={handleFilterChange}
          sortBy={sortBy}
          sortOrder={sortOrder}
          onSortChange={handleSortChange}
          placeholder="Search buses, routes, locations..."
          showAdvancedFilters={true}
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Live Map */}
        <div className="lg:col-span-2">
          <InteractiveMap
            buses={filteredBuses}
            height="400px"
            showControls={true}
          />
        </div>

        {/* Bus Details Panel */}
        <div className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Live Bus Feed</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3 max-h-96 overflow-y-auto">
              {filteredBuses.map((bus) => (
                <div
                  key={bus.id}
                  className={`p-3 rounded-lg border transition-all cursor-pointer ${
                    selectedBus === bus.id
                      ? "border-primary bg-primary/5"
                      : "border-border hover:border-primary/50"
                  }`}
                  onClick={() =>
                    setSelectedBus(selectedBus === bus.id ? null : bus.id)
                  }
                >
                  <div className="flex items-center justify-between mb-2">
                    <span className="font-semibold text-sm">{bus.id}</span>
                    <div className="flex items-center space-x-1">
                      <Badge
                        variant={
                          getOccupancyColor(bus.occupancy, bus.capacity) as any
                        }
                        className="text-xs"
                      >
                        {Math.round((bus.occupancy / bus.capacity) * 100)}%
                      </Badge>
                    </div>
                  </div>

                  <p className="text-xs text-muted-foreground mb-2">
                    {bus.route}
                  </p>
                  <p className="text-xs text-foreground mb-2">
                    📍 {bus.currentLocation}
                  </p>

                  <div className="flex items-center justify-between text-xs">
                    <span className="text-muted-foreground">
                      Next in {bus.eta}
                    </span>
                    {bus.occupancy > bus.capacity && (
                      <div className="flex items-center space-x-1 text-destructive">
                        <AlertTriangle className="h-3 w-3" />
                        <span>Overcrowded</span>
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>

          {selectedBus && (
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Next Stops</CardTitle>
              </CardHeader>
              <CardContent>
                {(() => {
                  const bus = liveBuses.find((b) => b.id === selectedBus);
                  return bus?.nextStops.map((stop, index) => (
                    <div
                      key={index}
                      className="flex items-center space-x-3 py-2"
                    >
                      <div
                        className={`w-2 h-2 rounded-full ${
                          index === 0 ? "bg-primary" : "bg-muted-foreground/30"
                        }`}
                      />
                      <span
                        className={`text-sm ${
                          index === 0
                            ? "font-medium text-foreground"
                            : "text-muted-foreground"
                        }`}
                      >
                        {stop}
                      </span>
                      {index === 0 && (
                        <Badge variant="secondary" className="ml-auto">
                          Next
                        </Badge>
                      )}
                    </div>
                  ));
                })()}
              </CardContent>
            </Card>
          )}
        </div>
      </div>
    </div>
  );
};

export default LiveTracking;
