import { useState, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { 
  Select, 
  SelectContent, 
  SelectItem, 
  SelectTrigger, 
  SelectValue 
} from "@/components/ui/select";
import { useToast } from "@/components/ui/use-toast";
import { 
  Route, 
  TrendingUp, 
  Clock, 
  Users, 
  MapPin,
  Zap,
  Brain,
  BarChart3,
  RefreshCw,
  CheckCircle,
  AlertTriangle
} from "lucide-react";

interface RouteData {
  id: string;
  name: string;
  distance: number;
  duration: number;
  demand: number;
  efficiency: number;
  passengers: number;
  stops: number;
  status: 'optimal' | 'needs-optimization' | 'critical';
}

interface OptimizationResult {
  routeId: string;
  originalEfficiency: number;
  optimizedEfficiency: number;
  timeSaved: number;
  fuelSaved: number;
  recommendations: string[];
}

const RouteOptimization = () => {
  const { toast } = useToast();
  const [routes, setRoutes] = useState<RouteData[]>([
    {
      id: "R001",
      name: "Jalandhar → Amritsar",
      distance: 85,
      duration: 120,
      demand: 85,
      efficiency: 78,
      passengers: 340,
      stops: 12,
      status: 'optimal'
    },
    {
      id: "R002", 
      name: "Ludhiana → Chandigarh",
      distance: 98,
      duration: 140,
      demand: 92,
      efficiency: 65,
      passengers: 420,
      stops: 15,
      status: 'needs-optimization'
    },
    {
      id: "R003",
      name: "Amritsar → Pathankot", 
      distance: 110,
      duration: 180,
      demand: 70,
      efficiency: 45,
      passengers: 280,
      stops: 18,
      status: 'critical'
    },
    {
      id: "R004",
      name: "Patiala → Bathinda",
      distance: 125,
      duration: 160,
      demand: 78,
      efficiency: 72,
      passengers: 315,
      stops: 14,
      status: 'optimal'
    }
  ]);

  const [selectedRoute, setSelectedRoute] = useState<string>("");
  const [isOptimizing, setIsOptimizing] = useState(false);
  const [optimizationResults, setOptimizationResults] = useState<OptimizationResult[]>([]);
  const [demandPrediction, setDemandPrediction] = useState({
    nextHour: 78,
    next3Hours: 85,
    next6Hours: 92,
    peakTime: "08:30 AM",
    lowTime: "02:30 PM"
  });

  // Simulate AI-powered route optimization
  const optimizeRoute = async (routeId: string) => {
    setIsOptimizing(true);
    
    // Simulate optimization process
    await new Promise(resolve => setTimeout(resolve, 3000));
    
    const route = routes.find(r => r.id === routeId);
    if (!route) return;

    const improvement = Math.random() * 25 + 10; // 10-35% improvement
    const timeSaved = Math.floor(route.duration * (improvement / 100));
    const fuelSaved = Math.floor(route.distance * 0.15 * (improvement / 100));

    const result: OptimizationResult = {
      routeId,
      originalEfficiency: route.efficiency,
      optimizedEfficiency: Math.min(95, route.efficiency + improvement),
      timeSaved,
      fuelSaved,
      recommendations: [
        "Reduce stops during low-demand periods",
        "Implement dynamic scheduling based on real-time demand",
        "Optimize traffic light coordination",
        "Use alternative routes during peak hours",
        "Adjust bus frequency based on passenger patterns"
      ]
    };

    setOptimizationResults(prev => [...prev, result]);
    
    // Update route efficiency
    setRoutes(prev => prev.map(r => 
      r.id === routeId 
        ? { 
            ...r, 
            efficiency: result.optimizedEfficiency,
            status: result.optimizedEfficiency > 80 ? 'optimal' : 
                   result.optimizedEfficiency > 60 ? 'needs-optimization' : 'critical'
          }
        : r
    ));

    setIsOptimizing(false);
    
    toast({
      title: "Route Optimized",
      description: `${route.name} efficiency improved by ${improvement.toFixed(1)}%`,
    });
  };

  const optimizeAllRoutes = async () => {
    setIsOptimizing(true);
    
    for (const route of routes) {
      if (route.status !== 'optimal') {
        await optimizeRoute(route.id);
        await new Promise(resolve => setTimeout(resolve, 1000)); // Delay between optimizations
      }
    }
    
    setIsOptimizing(false);
    
    toast({
      title: "Bulk Optimization Complete",
      description: "All routes have been optimized using AI algorithms",
    });
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'optimal': return 'text-green-600';
      case 'needs-optimization': return 'text-yellow-600';
      case 'critical': return 'text-red-600';
      default: return 'text-gray-600';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'optimal': return <CheckCircle className="h-4 w-4 text-green-600" />;
      case 'needs-optimization': return <Clock className="h-4 w-4 text-yellow-600" />;
      case 'critical': return <AlertTriangle className="h-4 w-4 text-red-600" />;
      default: return <Clock className="h-4 w-4" />;
    }
  };

  // Simulate real-time demand prediction updates
  useEffect(() => {
    const interval = setInterval(() => {
      setDemandPrediction(prev => ({
        ...prev,
        nextHour: Math.max(20, Math.min(100, prev.nextHour + (Math.random() - 0.5) * 10)),
        next3Hours: Math.max(20, Math.min(100, prev.next3Hours + (Math.random() - 0.5) * 8)),
        next6Hours: Math.max(20, Math.min(100, prev.next6Hours + (Math.random() - 0.5) * 6)),
      }));
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-2">
          <Brain className="h-6 w-6" />
          <h2 className="text-2xl font-bold">AI Route Optimization</h2>
        </div>
        
        <div className="flex items-center space-x-2">
          <Button 
            variant="outline" 
            onClick={() => window.location.reload()}
            disabled={isOptimizing}
          >
            <RefreshCw className="h-4 w-4 mr-2" />
            Refresh Data
          </Button>
          <Button 
            onClick={optimizeAllRoutes}
            disabled={isOptimizing}
          >
            <Zap className="h-4 w-4 mr-2" />
            {isOptimizing ? "Optimizing..." : "Optimize All Routes"}
          </Button>
        </div>
      </div>

      {/* Demand Prediction */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <TrendingUp className="h-5 w-5" />
            Real-time Demand Prediction
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
            <div className="text-center">
              <div className="text-2xl font-bold text-blue-600">{demandPrediction.nextHour.toFixed(0)}%</div>
              <div className="text-sm text-muted-foreground">Next Hour</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-green-600">{demandPrediction.next3Hours.toFixed(0)}%</div>
              <div className="text-sm text-muted-foreground">Next 3 Hours</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-purple-600">{demandPrediction.next6Hours.toFixed(0)}%</div>
              <div className="text-sm text-muted-foreground">Next 6 Hours</div>
            </div>
            <div className="text-center">
              <div className="text-lg font-bold text-orange-600">{demandPrediction.peakTime}</div>
              <div className="text-sm text-muted-foreground">Peak Time</div>
            </div>
            <div className="text-center">
              <div className="text-lg font-bold text-gray-600">{demandPrediction.lowTime}</div>
              <div className="text-sm text-muted-foreground">Low Demand</div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Route Optimization Controls */}
      <Card>
        <CardHeader>
          <CardTitle>Individual Route Optimization</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex gap-4">
            <Select value={selectedRoute} onValueChange={setSelectedRoute}>
              <SelectTrigger className="flex-1">
                <SelectValue placeholder="Select a route to optimize" />
              </SelectTrigger>
              <SelectContent>
                {routes.map((route) => (
                  <SelectItem key={route.id} value={route.id}>
                    {route.name} - {route.efficiency}% efficiency
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            <Button 
              onClick={() => selectedRoute && optimizeRoute(selectedRoute)}
              disabled={!selectedRoute || isOptimizing}
            >
              <Brain className="h-4 w-4 mr-2" />
              Optimize Route
            </Button>
          </div>
          
          {isOptimizing && (
            <div className="space-y-2">
              <div className="text-sm text-muted-foreground">Running AI optimization algorithms...</div>
              <Progress value={66} className="w-full" />
            </div>
          )}
        </CardContent>
      </Card>

      {/* Routes Overview */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {routes.map((route) => (
          <Card key={route.id}>
            <CardHeader>
              <div className="flex items-center justify-between">
                <CardTitle className="flex items-center gap-2">
                  <Route className="h-5 w-5" />
                  {route.name}
                </CardTitle>
                <div className="flex items-center gap-2">
                  {getStatusIcon(route.status)}
                  <Badge variant={route.status === 'optimal' ? 'default' : 
                                route.status === 'needs-optimization' ? 'secondary' : 'destructive'}>
                    {route.status.replace('-', ' ')}
                  </Badge>
                </div>
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="flex items-center gap-2">
                  <MapPin className="h-4 w-4 text-muted-foreground" />
                  <span className="text-sm">{route.distance} km</span>
                </div>
                <div className="flex items-center gap-2">
                  <Clock className="h-4 w-4 text-muted-foreground" />
                  <span className="text-sm">{route.duration} min</span>
                </div>
                <div className="flex items-center gap-2">
                  <Users className="h-4 w-4 text-muted-foreground" />
                  <span className="text-sm">{route.passengers} passengers</span>
                </div>
                <div className="flex items-center gap-2">
                  <BarChart3 className="h-4 w-4 text-muted-foreground" />
                  <span className="text-sm">{route.stops} stops</span>
                </div>
              </div>
              
              <div className="space-y-2">
                <div className="flex justify-between text-sm">
                  <span>Route Efficiency</span>
                  <span className={getStatusColor(route.status)}>{route.efficiency}%</span>
                </div>
                <Progress value={route.efficiency} className="w-full" />
              </div>
              
              <div className="space-y-2">
                <div className="flex justify-between text-sm">
                  <span>Demand Level</span>
                  <span>{route.demand}%</span>
                </div>
                <Progress value={route.demand} className="w-full" />
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Optimization Results */}
      {optimizationResults.length > 0 && (
        <Card>
          <CardHeader>
            <CardTitle>Optimization Results</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {optimizationResults.map((result, index) => {
                const route = routes.find(r => r.id === result.routeId);
                return (
                  <div key={index} className="p-4 border rounded-lg">
                    <div className="flex items-center justify-between mb-3">
                      <h4 className="font-semibold">{route?.name}</h4>
                      <Badge variant="default">
                        +{(result.optimizedEfficiency - result.originalEfficiency).toFixed(1)}% efficiency
                      </Badge>
                    </div>
                    
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-3">
                      <div className="text-center">
                        <div className="text-lg font-bold text-green-600">{result.timeSaved} min</div>
                        <div className="text-sm text-muted-foreground">Time Saved</div>
                      </div>
                      <div className="text-center">
                        <div className="text-lg font-bold text-blue-600">{result.fuelSaved} L</div>
                        <div className="text-sm text-muted-foreground">Fuel Saved</div>
                      </div>
                      <div className="text-center">
                        <div className="text-lg font-bold text-purple-600">{result.optimizedEfficiency.toFixed(1)}%</div>
                        <div className="text-sm text-muted-foreground">New Efficiency</div>
                      </div>
                    </div>
                    
                    <div>
                      <h5 className="font-medium mb-2">AI Recommendations:</h5>
                      <ul className="text-sm text-muted-foreground space-y-1">
                        {result.recommendations.slice(0, 3).map((rec, i) => (
                          <li key={i}>• {rec}</li>
                        ))}
                      </ul>
                    </div>
                  </div>
                );
              })}
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
};

export default RouteOptimization;
