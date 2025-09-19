import Header from "@/components/Header";
import StatsOverview from "@/components/StatsOverview";
import MapView from "@/components/MapView";
import BusCard from "@/components/BusCard";
import { useWebSocket, useSystemMetrics } from "@/hooks/useWebSocket";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Wifi, WifiOff, Activity, AlertTriangle } from "lucide-react";

const Index = () => {
  // Real-time data hooks
  const { isConnected, routeAlerts, getAllBusUpdates } = useWebSocket();
  const systemMetrics = useSystemMetrics();

  // Get real-time bus updates
  const realTimeBuses = getAllBusUpdates();

  // Mock data for Punjab bus routes (fallback when no real-time data)
  const mockBuses = [
    {
      busNumber: "PB-2501",
      route: "Jalandhar → Amritsar (Golden Temple)",
      currentOccupancy: 68,
      maxCapacity: 80,
      eta: "12 min",
      status: "on-time" as const,
      nextStop: "Kartarpur Corridor",
    },
    {
      busNumber: "PB-1847",
      route: "Ludhiana → Chandigarh",
      currentOccupancy: 36,
      maxCapacity: 80,
      eta: "8 min",
      status: "early" as const,
      nextStop: "ISBT Sector-17",
    },
    {
      busNumber: "PB-3921",
      route: "Amritsar → Pathankot (Vaishno Devi)",
      currentOccupancy: 76,
      maxCapacity: 80,
      eta: "15 min",
      status: "delayed" as const,
      nextStop: "Gurdaspur Junction",
    },
    {
      busNumber: "CH-5623",
      route: "Chandigarh → Patiala",
      currentOccupancy: 49,
      maxCapacity: 80,
      eta: "5 min",
      status: "on-time" as const,
      nextStop: "Rajpura Bus Stand",
    },
    {
      busNumber: "PB-7432",
      route: "Patiala → Bathinda",
      currentOccupancy: 72,
      maxCapacity: 80,
      eta: "18 min",
      status: "on-time" as const,
      nextStop: "Sangrur Market",
    },
    {
      busNumber: "JL-9871",
      route: "Jalandhar → Pathankot",
      currentOccupancy: 28,
      maxCapacity: 80,
      eta: "7 min",
      status: "early" as const,
      nextStop: "Dasuya Bypass",
    },
  ];

  // Use real-time data if available, otherwise fall back to mock data
  const displayBuses =
    realTimeBuses.length > 0
      ? realTimeBuses.map((bus) => ({
          busNumber: bus.id,
          route: `Route ${bus.id}`,
          currentOccupancy: bus.occupancy,
          maxCapacity: bus.capacity,
          eta: bus.estimatedArrival,
          status: bus.status,
          nextStop: bus.nextStop,
        }))
      : mockBuses;

  return (
    <div className="p-6 space-y-8">
      <div className="space-y-1">
        <h1 className="text-3xl font-bold text-foreground">
          Punjab Transit Dashboard
        </h1>
        <p className="text-muted-foreground">
          Real-time tracking and passenger management for tier-2 cities
        </p>
      </div>

      {/* Real-time Connection Status */}
      <Card>
        <CardContent className="pt-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="flex items-center space-x-2">
              {isConnected ? (
                <>
                  <Wifi className="h-5 w-5 text-green-500" />
                  <span className="text-sm font-medium text-green-700">
                    Live Data Connected
                  </span>
                </>
              ) : (
                <>
                  <WifiOff className="h-5 w-5 text-red-500" />
                  <span className="text-sm font-medium text-red-700">
                    Using Mock Data
                  </span>
                </>
              )}
            </div>

            {systemMetrics.lastUpdated && (
              <div className="flex items-center space-x-2 text-sm text-muted-foreground">
                <Activity className="h-4 w-4" />
                <span className="hidden sm:inline">Last updated: </span>
                <span>
                  {new Date(systemMetrics.lastUpdated).toLocaleTimeString()}
                </span>
              </div>
            )}
          </div>
        </CardContent>
      </Card>

      <StatsOverview />

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6">
        <MapView />

        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-lg font-semibold text-foreground">
              Live Bus Updates
            </h3>
            {realTimeBuses.length > 0 && (
              <Badge variant="secondary" className="flex items-center gap-1">
                <Activity className="h-3 w-3" />
                Live: {realTimeBuses.length}
              </Badge>
            )}
          </div>
          <div className="space-y-3 max-h-80 lg:max-h-96 overflow-y-auto pr-2">
            {displayBuses.slice(0, 4).map((bus, index) => (
              <BusCard key={index} {...bus} />
            ))}
          </div>
        </div>
      </div>

      {/* Active Alerts */}
      {routeAlerts.length > 0 && (
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <AlertTriangle className="h-5 w-5 text-orange-500" />
              Active Alerts
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {routeAlerts.slice(0, 3).map((alert) => (
                <div
                  key={alert.id}
                  className="flex items-start space-x-3 p-3 bg-accent/50 rounded-lg"
                >
                  <AlertTriangle
                    className={`h-4 w-4 mt-0.5 ${
                      alert.severity === "high"
                        ? "text-red-500"
                        : alert.severity === "medium"
                        ? "text-orange-500"
                        : "text-yellow-500"
                    }`}
                  />
                  <div className="flex-1">
                    <div className="flex items-center justify-between mb-1">
                      <span className="font-medium text-sm">
                        {alert.location}
                      </span>
                      <Badge
                        variant={
                          alert.severity === "high"
                            ? "destructive"
                            : alert.severity === "medium"
                            ? "default"
                            : "secondary"
                        }
                      >
                        {alert.severity}
                      </Badge>
                    </div>
                    <p className="text-sm text-muted-foreground">
                      {alert.message}
                    </p>
                    <p className="text-xs text-muted-foreground mt-1">
                      {new Date(alert.timestamp).toLocaleTimeString()}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
        {displayBuses.slice(4).map((bus, index) => (
          <BusCard key={index + 4} {...bus} />
        ))}
      </div>
    </div>
  );
};

export default Index;
