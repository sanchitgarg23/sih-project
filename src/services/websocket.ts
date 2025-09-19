// WebSocket service for real-time data updates
export interface BusLocation {
  id: string;
  lat: number;
  lng: number;
  heading: number;
  speed: number;
  timestamp: number;
}

export interface BusUpdate {
  id: string;
  status: "on-time" | "delayed" | "early" | "breakdown";
  occupancy: number;
  capacity: number;
  nextStop: string;
  estimatedArrival: string;
  location: BusLocation;
}

export interface PassengerCount {
  busId: string;
  count: number;
  capacity: number;
  timestamp: number;
}

export interface RouteAlert {
  id: string;
  routeId: string;
  type: "traffic" | "accident" | "construction" | "weather";
  severity: "low" | "medium" | "high";
  message: string;
  location: string;
  timestamp: number;
}

class WebSocketService {
  private ws: WebSocket | null = null;
  private reconnectAttempts = 0;
  private maxReconnectAttempts = 5;
  private reconnectDelay = 1000;
  private listeners: Map<string, Set<Function>> = new Map();
  private isConnected = false;
  private errorListeners: Set<(error: Error) => void> = new Set();
  private connectionStatusListeners: Set<(status: boolean) => void> = new Set();

  // Mock data generators for simulation
  private busIds = ["PB-001", "PB-002", "PB-003", "PB-004", "PB-005", "PB-006"];
  private routes = [
    {
      from: "Jalandhar",
      to: "Amritsar",
      coords: [
        [31.326, 75.5762],
        [31.634, 74.8723],
      ],
    },
    {
      from: "Ludhiana",
      to: "Chandigarh",
      coords: [
        [30.901, 75.8573],
        [30.7333, 76.7794],
      ],
    },
    {
      from: "Amritsar",
      to: "Pathankot",
      coords: [
        [31.634, 74.8723],
        [32.2746, 75.6493],
      ],
    },
  ];

  connect(url?: string) {
    // For demo purposes, we'll simulate WebSocket with mock data
    // In production, this would connect to actual WebSocket server
    this.simulateConnection();
  }

  private simulateConnection() {
    try {
      // Simulate connection delay
      setTimeout(() => {
        this.setConnectionStatus(true);
        this.emit("connected", { status: "connected" });

        // Start sending mock real-time updates
        this.startMockUpdates();
      }, 1000);
    } catch (error) {
      this.emitError(
        error instanceof Error ? error : new Error("Connection failed")
      );
    }
  }

  private startMockUpdates() {
    // Bus location updates every 5 seconds
    setInterval(() => {
      this.busIds.forEach((busId) => {
        const route =
          this.routes[Math.floor(Math.random() * this.routes.length)];
        const progress = Math.random();
        const startCoord = route.coords[0];
        const endCoord = route.coords[1];

        const lat = startCoord[0] + (endCoord[0] - startCoord[0]) * progress;
        const lng = startCoord[1] + (endCoord[1] - startCoord[1]) * progress;

        const update: BusUpdate = {
          id: busId,
          status:
            Math.random() > 0.8
              ? "delayed"
              : Math.random() > 0.9
              ? "early"
              : "on-time",
          occupancy: Math.floor(Math.random() * 40) + 10,
          capacity: 40,
          nextStop: `${route.to} Bus Stand`,
          estimatedArrival: new Date(
            Date.now() + Math.random() * 3600000
          ).toLocaleTimeString(),
          location: {
            id: busId,
            lat,
            lng,
            heading: Math.random() * 360,
            speed: Math.random() * 60 + 20,
            timestamp: Date.now(),
          },
        };

        this.emit("busUpdate", update);
      });
    }, 5000);

    // Passenger count updates every 10 seconds
    setInterval(() => {
      this.busIds.forEach((busId) => {
        const passengerCount: PassengerCount = {
          busId,
          count: Math.floor(Math.random() * 40) + 5,
          capacity: 40,
          timestamp: Date.now(),
        };

        this.emit("passengerCount", passengerCount);
      });
    }, 10000);

    // Route alerts occasionally
    setInterval(() => {
      if (Math.random() > 0.7) {
        const route =
          this.routes[Math.floor(Math.random() * this.routes.length)];
        const alertTypes = ["traffic", "construction", "weather"] as const;
        const severities = ["low", "medium", "high"] as const;

        const alert: RouteAlert = {
          id: `alert-${Date.now()}`,
          routeId: `${route.from}-${route.to}`,
          type: alertTypes[Math.floor(Math.random() * alertTypes.length)],
          severity: severities[Math.floor(Math.random() * severities.length)],
          message: this.generateAlertMessage(),
          location: `${route.from} - ${route.to} Highway`,
          timestamp: Date.now(),
        };

        this.emit("routeAlert", alert);
      }
    }, 30000);

    // System status updates
    setInterval(() => {
      const systemStatus = {
        activeBuses: this.busIds.length,
        totalPassengers: Math.floor(Math.random() * 200) + 100,
        onTimePerformance: Math.random() * 20 + 80, // 80-100%
        averageDelay: Math.random() * 10 + 2, // 2-12 minutes
        timestamp: Date.now(),
      };

      this.emit("systemStatus", systemStatus);
    }, 15000);
  }

  private generateAlertMessage(): string {
    const messages = [
      "Heavy traffic reported on this route. Expect delays of 10-15 minutes.",
      "Road construction causing lane closures. Alternative routes recommended.",
      "Weather conditions affecting visibility. Buses operating at reduced speed.",
      "Minor accident cleared. Traffic flow returning to normal.",
      "Festival procession causing temporary route diversions.",
      "Bridge maintenance scheduled. Temporary route changes in effect.",
    ];

    return messages[Math.floor(Math.random() * messages.length)];
  }

  disconnect() {
    if (this.ws) {
      this.ws.close();
      this.ws = null;
    }
    this.setConnectionStatus(false);
    this.emit("disconnected", { status: "disconnected" });
  }

  // Error handling methods
  onError(callback: (error: Error) => void) {
    this.errorListeners.add(callback);
    return () => this.errorListeners.delete(callback);
  }

  onConnectionStatusChange(callback: (status: boolean) => void) {
    this.connectionStatusListeners.add(callback);
    return () => this.connectionStatusListeners.delete(callback);
  }

  private emitError(error: Error) {
    console.error("WebSocket Error:", error);
    this.errorListeners.forEach((callback) => {
      try {
        callback(error);
      } catch (err) {
        console.error("Error in error callback:", err);
      }
    });
  }

  private setConnectionStatus(status: boolean) {
    if (this.isConnected !== status) {
      this.isConnected = status;
      this.connectionStatusListeners.forEach((callback) => {
        try {
          callback(status);
        } catch (err) {
          console.error("Error in connection status callback:", err);
        }
      });
    }
  }

  on(event: string, callback: Function) {
    if (!this.listeners.has(event)) {
      this.listeners.set(event, new Set());
    }
    this.listeners.get(event)!.add(callback);
  }

  off(event: string, callback: Function) {
    const eventListeners = this.listeners.get(event);
    if (eventListeners) {
      eventListeners.delete(callback);
    }
  }

  private emit(event: string, data: any) {
    const eventListeners = this.listeners.get(event);
    if (eventListeners) {
      eventListeners.forEach((callback) => callback(data));
    }
  }

  isConnectedToServer(): boolean {
    return this.isConnected;
  }

  // Send commands to buses (simulation)
  sendBusCommand(busId: string, command: string, data?: any) {
    console.log(`Sending command to ${busId}:`, command, data);

    // Simulate command acknowledgment
    setTimeout(() => {
      this.emit("commandAck", {
        busId,
        command,
        status: "acknowledged",
        timestamp: Date.now(),
      });
    }, 1000);
  }

  // Request specific data
  requestBusData(busId: string) {
    // Simulate immediate response with current bus data
    const route = this.routes[Math.floor(Math.random() * this.routes.length)];
    const progress = Math.random();
    const startCoord = route.coords[0];
    const endCoord = route.coords[1];

    const lat = startCoord[0] + (endCoord[0] - startCoord[0]) * progress;
    const lng = startCoord[1] + (endCoord[1] - startCoord[1]) * progress;

    const busData: BusUpdate = {
      id: busId,
      status: Math.random() > 0.8 ? "delayed" : "on-time",
      occupancy: Math.floor(Math.random() * 40) + 10,
      capacity: 40,
      nextStop: `${route.to} Bus Stand`,
      estimatedArrival: new Date(
        Date.now() + Math.random() * 3600000
      ).toLocaleTimeString(),
      location: {
        id: busId,
        lat,
        lng,
        heading: Math.random() * 360,
        speed: Math.random() * 60 + 20,
        timestamp: Date.now(),
      },
    };

    this.emit("busData", busData);
  }
}

// Export singleton instance
export const websocketService = new WebSocketService();

// Auto-connect when service is imported
websocketService.connect();
