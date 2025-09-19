import React from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import {
  Loader2,
  RefreshCw,
  AlertTriangle,
  Wifi,
  WifiOff,
  Clock,
  CheckCircle,
} from "lucide-react";

interface LoadingStateProps {
  loading?: boolean;
  error?: string | null;
  retry?: () => void;
  children?: React.ReactNode;
  loadingText?: string;
  emptyState?: {
    title: string;
    description: string;
    action?: {
      label: string;
      onClick: () => void;
    };
  };
  className?: string;
}

const LoadingState = ({
  loading = false,
  error = null,
  retry,
  children,
  loadingText = "Loading...",
  emptyState,
  className = "",
}: LoadingStateProps) => {
  // Error state
  if (error) {
    return (
      <Card className={className}>
        <CardContent className="p-6">
          <Alert variant="destructive">
            <AlertTriangle className="h-4 w-4" />
            <AlertTitle>Error</AlertTitle>
            <AlertDescription className="mt-2">
              {error}
              {retry && (
                <Button
                  variant="outline"
                  size="sm"
                  onClick={retry}
                  className="mt-3 ml-0"
                >
                  <RefreshCw className="h-4 w-4 mr-2" />
                  Try Again
                </Button>
              )}
            </AlertDescription>
          </Alert>
        </CardContent>
      </Card>
    );
  }

  // Loading state
  if (loading) {
    return (
      <Card className={className}>
        <CardContent className="p-6">
          <div className="flex flex-col items-center justify-center space-y-4 py-8">
            <Loader2 className="h-8 w-8 animate-spin text-primary" />
            <p className="text-sm text-muted-foreground">{loadingText}</p>
          </div>
        </CardContent>
      </Card>
    );
  }

  // Empty state
  if (emptyState && !children) {
    return (
      <Card className={className}>
        <CardContent className="p-6">
          <div className="flex flex-col items-center justify-center space-y-4 py-8 text-center">
            <div className="p-3 bg-muted rounded-full">
              <AlertTriangle className="h-6 w-6 text-muted-foreground" />
            </div>
            <div className="space-y-2">
              <h3 className="font-semibold">{emptyState.title}</h3>
              <p className="text-sm text-muted-foreground max-w-sm">
                {emptyState.description}
              </p>
            </div>
            {emptyState.action && (
              <Button onClick={emptyState.action.onClick}>
                {emptyState.action.label}
              </Button>
            )}
          </div>
        </CardContent>
      </Card>
    );
  }

  // Success state - render children
  return <>{children}</>;
};

// Skeleton loading components
export const SkeletonCard = ({ className = "" }: { className?: string }) => (
  <Card className={className}>
    <CardContent className="p-6">
      <div className="space-y-4">
        <div className="flex items-center space-x-4">
          <div className="w-10 h-10 bg-muted rounded-lg animate-pulse" />
          <div className="space-y-2 flex-1">
            <div className="h-4 bg-muted rounded animate-pulse" />
            <div className="h-3 bg-muted rounded w-2/3 animate-pulse" />
          </div>
        </div>
        <div className="space-y-2">
          <div className="h-3 bg-muted rounded animate-pulse" />
          <div className="h-3 bg-muted rounded w-4/5 animate-pulse" />
        </div>
      </div>
    </CardContent>
  </Card>
);

export const SkeletonTable = ({
  rows = 5,
  cols = 4,
}: {
  rows?: number;
  cols?: number;
}) => (
  <Card>
    <CardContent className="p-0">
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead className="border-b">
            <tr>
              {Array.from({ length: cols }).map((_, i) => (
                <th key={i} className="text-left p-4">
                  <div className="h-4 bg-muted rounded animate-pulse" />
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {Array.from({ length: rows }).map((_, rowIndex) => (
              <tr key={rowIndex} className="border-b">
                {Array.from({ length: cols }).map((_, colIndex) => (
                  <td key={colIndex} className="p-4">
                    <div className="h-4 bg-muted rounded animate-pulse" />
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </CardContent>
  </Card>
);

// Connection status indicator
export const ConnectionStatus = ({
  isConnected,
  lastUpdated,
  className = "",
}: {
  isConnected: boolean;
  lastUpdated?: number;
  className?: string;
}) => (
  <Alert className={className}>
    <div className="flex items-center space-x-2">
      {isConnected ? (
        <>
          <Wifi className="h-4 w-4 text-green-500" />
          <CheckCircle className="h-4 w-4 text-green-500" />
        </>
      ) : (
        <>
          <WifiOff className="h-4 w-4 text-red-500" />
          <AlertTriangle className="h-4 w-4 text-red-500" />
        </>
      )}
    </div>
    <AlertTitle>{isConnected ? "Connected" : "Connection Lost"}</AlertTitle>
    <AlertDescription>
      {isConnected ? (
        <>
          Real-time data is active
          {lastUpdated && (
            <span className="ml-2 text-xs">
              • Last updated: {new Date(lastUpdated).toLocaleTimeString()}
            </span>
          )}
        </>
      ) : (
        "Using cached data. Attempting to reconnect..."
      )}
    </AlertDescription>
  </Alert>
);

// Retry mechanism hook
export const useRetry = (maxRetries = 3, delay = 1000) => {
  const [retryCount, setRetryCount] = React.useState(0);
  const [isRetrying, setIsRetrying] = React.useState(false);

  const retry = React.useCallback(
    async (fn: () => Promise<any>) => {
      if (retryCount >= maxRetries) {
        throw new Error(`Max retries (${maxRetries}) exceeded`);
      }

      setIsRetrying(true);

      try {
        await new Promise((resolve) =>
          setTimeout(resolve, delay * Math.pow(2, retryCount))
        );
        const result = await fn();
        setRetryCount(0); // Reset on success
        return result;
      } catch (error) {
        setRetryCount((prev) => prev + 1);
        throw error;
      } finally {
        setIsRetrying(false);
      }
    },
    [retryCount, maxRetries, delay]
  );

  const reset = React.useCallback(() => {
    setRetryCount(0);
    setIsRetrying(false);
  }, []);

  return {
    retry,
    retryCount,
    isRetrying,
    reset,
    canRetry: retryCount < maxRetries,
  };
};

export default LoadingState;
