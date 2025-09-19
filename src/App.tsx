import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import ErrorBoundary from "./components/ErrorBoundary";
import Sidebar from "@/components/Sidebar";
import Index from "./pages/Index";
import LiveTracking from "./pages/LiveTracking";
import RouteManagement from "./pages/RouteManagement";
import Analytics from "./pages/Analytics";
import PassengerPortal from "./pages/PassengerPortal";
import AdminPanel from "./pages/AdminPanel";
import Booking from "./pages/Booking";
import Notifications from "./pages/Notifications";
import RouteOptimization from "./pages/RouteOptimization";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

const Layout = ({ children }: { children: React.ReactNode }) => (
  <div className="flex min-h-screen bg-background">
    <Sidebar />
    <main className="flex-1 overflow-x-hidden">
      <div className="max-w-full">{children}</div>
    </main>
  </div>
);

const App = () => (
  <ErrorBoundary showDetails={process.env.NODE_ENV === "development"}>
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Toaster />
        <Sonner />
        <BrowserRouter>
          <Routes>
            <Route
              path="/"
              element={
                <Layout>
                  <Index />
                </Layout>
              }
            />
            <Route
              path="/tracking"
              element={
                <Layout>
                  <LiveTracking />
                </Layout>
              }
            />
            <Route
              path="/routes"
              element={
                <Layout>
                  <RouteManagement />
                </Layout>
              }
            />
            <Route
              path="/analytics"
              element={
                <Layout>
                  <Analytics />
                </Layout>
              }
            />
            <Route
              path="/passenger"
              element={
                <Layout>
                  <PassengerPortal />
                </Layout>
              }
            />
            <Route
              path="/booking"
              element={
                <Layout>
                  <Booking />
                </Layout>
              }
            />
            <Route
              path="/notifications"
              element={
                <Layout>
                  <Notifications />
                </Layout>
              }
            />
            <Route
              path="/optimization"
              element={
                <Layout>
                  <RouteOptimization />
                </Layout>
              }
            />
            <Route
              path="/admin"
              element={
                <Layout>
                  <AdminPanel />
                </Layout>
              }
            />
            {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
            <Route path="*" element={<NotFound />} />
          </Routes>
        </BrowserRouter>
      </TooltipProvider>
    </QueryClientProvider>
  </ErrorBoundary>
);

export default App;
