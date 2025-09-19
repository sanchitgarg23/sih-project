import { useState, useEffect, useCallback } from 'react';
import { websocketService, BusUpdate, PassengerCount, RouteAlert } from '@/services/websocket';

interface SystemStatus {
  activeBuses: number;
  totalPassengers: number;
  onTimePerformance: number;
  averageDelay: number;
  timestamp: number;
}

interface WebSocketState {
  isConnected: boolean;
  busUpdates: Map<string, BusUpdate>;
  passengerCounts: Map<string, PassengerCount>;
  routeAlerts: RouteAlert[];
  systemStatus: SystemStatus | null;
  connectionError: string | null;
}

export const useWebSocket = () => {
  const [state, setState] = useState<WebSocketState>({
    isConnected: false,
    busUpdates: new Map(),
    passengerCounts: new Map(),
    routeAlerts: [],
    systemStatus: null,
    connectionError: null,
  });

  const updateBusData = useCallback((busUpdate: BusUpdate) => {
    setState(prev => ({
      ...prev,
      busUpdates: new Map(prev.busUpdates.set(busUpdate.id, busUpdate))
    }));
  }, []);

  const updatePassengerCount = useCallback((passengerCount: PassengerCount) => {
    setState(prev => ({
      ...prev,
      passengerCounts: new Map(prev.passengerCounts.set(passengerCount.busId, passengerCount))
    }));
  }, []);

  const addRouteAlert = useCallback((alert: RouteAlert) => {
    setState(prev => ({
      ...prev,
      routeAlerts: [alert, ...prev.routeAlerts.slice(0, 9)] // Keep only last 10 alerts
    }));
  }, []);

  const updateSystemStatus = useCallback((status: SystemStatus) => {
    setState(prev => ({
      ...prev,
      systemStatus: status
    }));
  }, []);

  const handleConnection = useCallback(() => {
    setState(prev => ({
      ...prev,
      isConnected: true,
      connectionError: null
    }));
  }, []);

  const handleDisconnection = useCallback(() => {
    setState(prev => ({
      ...prev,
      isConnected: false
    }));
  }, []);

  const handleError = useCallback((error: any) => {
    setState(prev => ({
      ...prev,
      connectionError: error.message || 'Connection error',
      isConnected: false
    }));
  }, []);

  useEffect(() => {
    // Set up event listeners
    websocketService.on('connected', handleConnection);
    websocketService.on('disconnected', handleDisconnection);
    websocketService.on('error', handleError);
    websocketService.on('busUpdate', updateBusData);
    websocketService.on('passengerCount', updatePassengerCount);
    websocketService.on('routeAlert', addRouteAlert);
    websocketService.on('systemStatus', updateSystemStatus);

    // Cleanup on unmount
    return () => {
      websocketService.off('connected', handleConnection);
      websocketService.off('disconnected', handleDisconnection);
      websocketService.off('error', handleError);
      websocketService.off('busUpdate', updateBusData);
      websocketService.off('passengerCount', updatePassengerCount);
      websocketService.off('routeAlert', addRouteAlert);
      websocketService.off('systemStatus', updateSystemStatus);
    };
  }, [
    handleConnection,
    handleDisconnection,
    handleError,
    updateBusData,
    updatePassengerCount,
    addRouteAlert,
    updateSystemStatus
  ]);

  // Helper functions
  const getBusUpdate = useCallback((busId: string): BusUpdate | undefined => {
    return state.busUpdates.get(busId);
  }, [state.busUpdates]);

  const getPassengerCount = useCallback((busId: string): PassengerCount | undefined => {
    return state.passengerCounts.get(busId);
  }, [state.passengerCounts]);

  const getAllBusUpdates = useCallback((): BusUpdate[] => {
    return Array.from(state.busUpdates.values());
  }, [state.busUpdates]);

  const getActiveAlerts = useCallback((): RouteAlert[] => {
    const now = Date.now();
    const oneHourAgo = now - (60 * 60 * 1000);
    return state.routeAlerts.filter(alert => alert.timestamp > oneHourAgo);
  }, [state.routeAlerts]);

  const sendBusCommand = useCallback((busId: string, command: string, data?: any) => {
    websocketService.sendBusCommand(busId, command, data);
  }, []);

  const requestBusData = useCallback((busId: string) => {
    websocketService.requestBusData(busId);
  }, []);

  const reconnect = useCallback(() => {
    websocketService.disconnect();
    setTimeout(() => {
      websocketService.connect();
    }, 1000);
  }, []);

  return {
    // State
    isConnected: state.isConnected,
    connectionError: state.connectionError,
    systemStatus: state.systemStatus,
    routeAlerts: state.routeAlerts,
    
    // Data getters
    getBusUpdate,
    getPassengerCount,
    getAllBusUpdates,
    getActiveAlerts,
    
    // Actions
    sendBusCommand,
    requestBusData,
    reconnect,
    
    // Raw data (for advanced use cases)
    busUpdates: state.busUpdates,
    passengerCounts: state.passengerCounts,
  };
};

// Hook for specific bus data
export const useBusData = (busId: string) => {
  const { getBusUpdate, getPassengerCount, requestBusData } = useWebSocket();
  
  const busUpdate = getBusUpdate(busId);
  const passengerCount = getPassengerCount(busId);
  
  useEffect(() => {
    // Request initial data for this bus
    requestBusData(busId);
  }, [busId, requestBusData]);
  
  return {
    busUpdate,
    passengerCount,
    isLoading: !busUpdate,
  };
};

// Hook for system-wide metrics
export const useSystemMetrics = () => {
  const { systemStatus, getAllBusUpdates, getActiveAlerts } = useWebSocket();
  
  const allBuses = getAllBusUpdates();
  const activeAlerts = getActiveAlerts();
  
  const metrics = {
    totalBuses: allBuses.length,
    onTimeBuses: allBuses.filter(bus => bus.status === 'on-time').length,
    delayedBuses: allBuses.filter(bus => bus.status === 'delayed').length,
    totalPassengers: allBuses.reduce((sum, bus) => sum + bus.occupancy, 0),
    averageOccupancy: allBuses.length > 0 
      ? allBuses.reduce((sum, bus) => sum + (bus.occupancy / bus.capacity), 0) / allBuses.length * 100
      : 0,
    activeAlerts: activeAlerts.length,
    highPriorityAlerts: activeAlerts.filter(alert => alert.severity === 'high').length,
  };
  
  return {
    ...metrics,
    systemStatus,
    lastUpdated: systemStatus?.timestamp,
  };
};
