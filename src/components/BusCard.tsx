import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Bus, Users, Clock, Navigation } from "lucide-react";

interface BusCardProps {
  busNumber: string;
  route: string;
  currentOccupancy: number;
  maxCapacity: number;
  eta: string;
  status: "on-time" | "delayed" | "early";
  nextStop: string;
}

const BusCard = ({
  busNumber,
  route,
  currentOccupancy,
  maxCapacity,
  eta,
  status,
  nextStop,
}: BusCardProps) => {
  const occupancyPercentage = (currentOccupancy / maxCapacity) * 100;

  const getOccupancyColor = () => {
    if (occupancyPercentage < 70) return "text-success";
    if (occupancyPercentage < 90) return "text-warning";
    return "text-destructive";
  };

  const getOccupancyBg = () => {
    if (occupancyPercentage < 70) return "bg-success/10 border-success/20";
    if (occupancyPercentage < 90) return "bg-warning/10 border-warning/20";
    return "bg-destructive/10 border-destructive/20";
  };

  const getStatusColor = () => {
    switch (status) {
      case "on-time":
        return "bg-success";
      case "delayed":
        return "bg-destructive";
      case "early":
        return "bg-primary";
      default:
        return "bg-muted";
    }
  };

  return (
    <Card
      className="hover:shadow-md transition-shadow focus-within:ring-2 focus-within:ring-primary focus-within:ring-offset-2"
      role="article"
      aria-label={`Bus ${busNumber} on route ${route}`}
    >
      <CardHeader className="pb-3">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <div className="flex items-center space-x-2 min-w-0 flex-1">
            <Bus
              className="h-5 w-5 text-primary flex-shrink-0"
              aria-hidden="true"
            />
            <span className="font-semibold text-foreground truncate">
              {busNumber}
            </span>
          </div>
          <Badge className={`${getStatusColor()} flex-shrink-0`}>
            {status}
          </Badge>
        </div>
        <div className="text-sm text-muted-foreground truncate">{route}</div>
      </CardHeader>

      <CardContent className="p-6 space-y-4">
        <div className={`p-3 rounded-lg border ${getOccupancyBg()}`}>
          <div className="flex items-center justify-between mb-2">
            <div className="flex items-center space-x-1">
              <Users className="h-4 w-4" aria-hidden="true" />
              <span className="text-sm font-medium">Occupancy</span>
            </div>
            <span
              className={`text-sm font-semibold ${getOccupancyColor()}`}
              aria-label={`${currentOccupancy} passengers out of ${maxCapacity} capacity, ${occupancyPercentage.toFixed(
                0
              )}% full`}
            >
              {currentOccupancy}/{maxCapacity}
            </span>
          </div>
          <div
            className="w-full bg-muted rounded-full h-2"
            role="progressbar"
            aria-valuenow={occupancyPercentage}
            aria-valuemin={0}
            aria-valuemax={100}
            aria-label={`Bus occupancy: ${occupancyPercentage.toFixed(0)}%`}
          >
            <div
              className={`h-2 rounded-full transition-all ${
                occupancyPercentage < 70
                  ? "bg-success"
                  : occupancyPercentage < 90
                  ? "bg-warning"
                  : "bg-destructive"
              }`}
              style={{ width: `${Math.min(occupancyPercentage, 100)}%` }}
            />
          </div>
        </div>

        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-1">
            <Clock
              className="h-4 w-4 text-muted-foreground"
              aria-hidden="true"
            />
            <span className="text-sm text-muted-foreground">ETA</span>
          </div>
          <span
            className="text-sm font-semibold text-foreground"
            aria-label={`Estimated time of arrival: ${eta}`}
          >
            {eta}
          </span>
        </div>

        <div className="flex items-center space-x-1">
          <Navigation
            className="h-4 w-4 text-muted-foreground"
            aria-hidden="true"
          />
          <span className="text-sm text-muted-foreground">
            Next: {nextStop}
          </span>
        </div>
      </CardContent>
    </Card>
  );
};

export default BusCard;
