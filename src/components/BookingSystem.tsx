import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Separator } from "@/components/ui/separator";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import {
  MapPin,
  Calendar,
  Clock,
  Users,
  CreditCard,
  CheckCircle,
  AlertCircle,
  Bus,
  Ticket,
  Download,
} from "lucide-react";

interface Route {
  id: string;
  from: string;
  to: string;
  duration: string;
  distance: string;
  price: number;
  buses: Bus[];
}

interface Bus {
  id: string;
  departureTime: string;
  arrivalTime: string;
  availableSeats: number;
  totalSeats: number;
  busType: string;
  amenities: string[];
  price: number;
}

interface BookingSystemProps {
  routes: Route[];
}

const BookingSystem = ({ routes }: BookingSystemProps) => {
  const [selectedRoute, setSelectedRoute] = useState<Route | null>(null);
  const [selectedBus, setSelectedBus] = useState<Bus | null>(null);
  const [selectedSeats, setSelectedSeats] = useState<number[]>([]);
  const [passengerDetails, setPassengerDetails] = useState({
    name: "",
    email: "",
    phone: "",
    age: "",
    gender: "",
  });
  const [bookingStep, setBookingStep] = useState(1);
  const [isBookingComplete, setIsBookingComplete] = useState(false);
  const [bookingId, setBookingId] = useState("");

  const handleRouteSelect = (routeId: string) => {
    const route = routes.find((r) => r.id === routeId);
    setSelectedRoute(route || null);
    setSelectedBus(null);
    setSelectedSeats([]);
    setBookingStep(2);
  };

  const handleBusSelect = (bus: Bus) => {
    setSelectedBus(bus);
    setSelectedSeats([]);
    setBookingStep(3);
  };

  const handleSeatSelect = (seatNumber: number) => {
    if (selectedSeats.includes(seatNumber)) {
      setSelectedSeats(selectedSeats.filter((s) => s !== seatNumber));
    } else if (selectedSeats.length < 4) {
      // Max 4 seats per booking
      setSelectedSeats([...selectedSeats, seatNumber]);
    }
  };

  const generateSeatLayout = () => {
    if (!selectedBus) return [];

    const seats = [];
    const totalSeats = selectedBus.totalSeats;
    const occupiedSeats = Math.floor(totalSeats - selectedBus.availableSeats);

    for (let i = 1; i <= totalSeats; i++) {
      const isOccupied = i <= occupiedSeats;
      const isSelected = selectedSeats.includes(i);
      seats.push({
        number: i,
        isOccupied,
        isSelected,
        isAvailable: !isOccupied,
      });
    }

    return seats;
  };

  const calculateTotal = () => {
    if (!selectedBus) return 0;
    return selectedBus.price * selectedSeats.length;
  };

  const handleBookingSubmit = () => {
    // Simulate booking process
    const newBookingId = `PB${Date.now().toString().slice(-6)}`;
    setBookingId(newBookingId);
    setIsBookingComplete(true);
    setBookingStep(5);
  };

  const resetBooking = () => {
    setSelectedRoute(null);
    setSelectedBus(null);
    setSelectedSeats([]);
    setPassengerDetails({
      name: "",
      email: "",
      phone: "",
      age: "",
      gender: "",
    });
    setBookingStep(1);
    setIsBookingComplete(false);
    setBookingId("");
  };

  return (
    <div className="space-y-6">
      {/* Progress Indicator */}
      <div className="flex items-center justify-center space-x-4">
        {[1, 2, 3, 4, 5].map((step) => (
          <div key={step} className="flex items-center">
            <div
              className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium ${
                bookingStep >= step
                  ? "bg-primary text-primary-foreground"
                  : "bg-muted text-muted-foreground"
              }`}
            >
              {step}
            </div>
            {step < 5 && (
              <div
                className={`w-12 h-0.5 ${
                  bookingStep > step ? "bg-primary" : "bg-muted"
                }`}
              />
            )}
          </div>
        ))}
      </div>

      {/* Step 1: Route Selection */}
      {bookingStep === 1 && (
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <MapPin className="h-5 w-5" />
              Select Route
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {routes.map((route) => (
              <div
                key={route.id}
                className="p-4 border rounded-lg cursor-pointer hover:bg-accent transition-colors"
                onClick={() => handleRouteSelect(route.id)}
              >
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center space-x-2">
                    <span className="font-semibold">{route.from}</span>
                    <span className="text-muted-foreground">→</span>
                    <span className="font-semibold">{route.to}</span>
                  </div>
                  <Badge variant="secondary">₹{route.price}</Badge>
                </div>
                <div className="flex items-center space-x-4 text-sm text-muted-foreground">
                  <span className="flex items-center gap-1">
                    <Clock className="h-4 w-4" />
                    {route.duration}
                  </span>
                  <span>{route.distance}</span>
                  <span>{route.buses.length} buses available</span>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>
      )}

      {/* Step 2: Bus Selection */}
      {bookingStep === 2 && selectedRoute && (
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Bus className="h-5 w-5" />
              Select Bus - {selectedRoute.from} to {selectedRoute.to}
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {selectedRoute.buses.map((bus) => (
              <div
                key={bus.id}
                className="p-4 border rounded-lg cursor-pointer hover:bg-accent transition-colors"
                onClick={() => handleBusSelect(bus)}
              >
                <div className="flex items-center justify-between mb-3">
                  <div>
                    <div className="font-semibold">{bus.id}</div>
                    <div className="text-sm text-muted-foreground">
                      {bus.busType}
                    </div>
                  </div>
                  <Badge variant="secondary">₹{bus.price}</Badge>
                </div>

                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-3">
                  <div className="text-sm">
                    <div className="text-muted-foreground">Departure</div>
                    <div className="font-medium">{bus.departureTime}</div>
                  </div>
                  <div className="text-sm">
                    <div className="text-muted-foreground">Arrival</div>
                    <div className="font-medium">{bus.arrivalTime}</div>
                  </div>
                  <div className="text-sm">
                    <div className="text-muted-foreground">Available Seats</div>
                    <div className="font-medium">
                      {bus.availableSeats}/{bus.totalSeats}
                    </div>
                  </div>
                  <div className="text-sm">
                    <div className="text-muted-foreground">Amenities</div>
                    <div className="font-medium">
                      {bus.amenities.join(", ")}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>
      )}

      {/* Step 3: Seat Selection */}
      {bookingStep === 3 && selectedBus && (
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Users className="h-5 w-5" />
              Select Seats - {selectedBus.id}
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-4 gap-2 max-w-md mx-auto">
              {generateSeatLayout().map((seat) => (
                <Button
                  key={seat.number}
                  variant={
                    seat.isSelected
                      ? "default"
                      : seat.isOccupied
                      ? "destructive"
                      : "outline"
                  }
                  size="sm"
                  disabled={seat.isOccupied}
                  onClick={() => handleSeatSelect(seat.number)}
                  className="aspect-square"
                >
                  {seat.number}
                </Button>
              ))}
            </div>

            <div className="flex justify-center space-x-6 text-sm">
              <div className="flex items-center gap-2">
                <div className="w-4 h-4 bg-muted border rounded"></div>
                <span>Available</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-4 h-4 bg-primary rounded"></div>
                <span>Selected</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-4 h-4 bg-destructive rounded"></div>
                <span>Occupied</span>
              </div>
            </div>

            {selectedSeats.length > 0 && (
              <div className="text-center">
                <p className="mb-2">
                  Selected Seats: {selectedSeats.join(", ")}
                </p>
                <p className="text-lg font-semibold">
                  Total: ₹{calculateTotal()}
                </p>
                <Button
                  onClick={() => setBookingStep(4)}
                  className="mt-4"
                  disabled={selectedSeats.length === 0}
                >
                  Continue to Passenger Details
                </Button>
              </div>
            )}
          </CardContent>
        </Card>
      )}

      {/* Step 4: Passenger Details */}
      {bookingStep === 4 && (
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Users className="h-5 w-5" />
              Passenger Details
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <Label htmlFor="name">Full Name *</Label>
                <Input
                  id="name"
                  value={passengerDetails.name}
                  onChange={(e) =>
                    setPassengerDetails((prev) => ({
                      ...prev,
                      name: e.target.value,
                    }))
                  }
                  placeholder="Enter full name"
                />
              </div>
              <div>
                <Label htmlFor="email">Email *</Label>
                <Input
                  id="email"
                  type="email"
                  value={passengerDetails.email}
                  onChange={(e) =>
                    setPassengerDetails((prev) => ({
                      ...prev,
                      email: e.target.value,
                    }))
                  }
                  placeholder="Enter email address"
                />
              </div>
              <div>
                <Label htmlFor="phone">Phone Number *</Label>
                <Input
                  id="phone"
                  value={passengerDetails.phone}
                  onChange={(e) =>
                    setPassengerDetails((prev) => ({
                      ...prev,
                      phone: e.target.value,
                    }))
                  }
                  placeholder="Enter phone number"
                />
              </div>
              <div>
                <Label htmlFor="age">Age *</Label>
                <Input
                  id="age"
                  type="number"
                  value={passengerDetails.age}
                  onChange={(e) =>
                    setPassengerDetails((prev) => ({
                      ...prev,
                      age: e.target.value,
                    }))
                  }
                  placeholder="Enter age"
                />
              </div>
              <div>
                <Label htmlFor="gender">Gender *</Label>
                <Select
                  value={passengerDetails.gender}
                  onValueChange={(value) =>
                    setPassengerDetails((prev) => ({ ...prev, gender: value }))
                  }
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Select gender" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="male">Male</SelectItem>
                    <SelectItem value="female">Female</SelectItem>
                    <SelectItem value="other">Other</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            <Separator />

            <div className="bg-accent/50 p-4 rounded-lg">
              <h4 className="font-semibold mb-2">Booking Summary</h4>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span>Route:</span>
                  <span>
                    {selectedRoute?.from} → {selectedRoute?.to}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span>Bus:</span>
                  <span>{selectedBus?.id}</span>
                </div>
                <div className="flex justify-between">
                  <span>Departure:</span>
                  <span>{selectedBus?.departureTime}</span>
                </div>
                <div className="flex justify-between">
                  <span>Seats:</span>
                  <span>{selectedSeats.join(", ")}</span>
                </div>
                <div className="flex justify-between font-semibold">
                  <span>Total Amount:</span>
                  <span>₹{calculateTotal()}</span>
                </div>
              </div>
            </div>

            <div className="flex gap-2">
              <Button variant="outline" onClick={() => setBookingStep(3)}>
                Back to Seat Selection
              </Button>
              <Button
                onClick={handleBookingSubmit}
                disabled={
                  !passengerDetails.name ||
                  !passengerDetails.email ||
                  !passengerDetails.phone ||
                  !passengerDetails.age ||
                  !passengerDetails.gender
                }
                className="flex-1"
              >
                <CreditCard className="h-4 w-4 mr-2" />
                Proceed to Payment
              </Button>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Step 5: Booking Confirmation */}
      {bookingStep === 5 && isBookingComplete && (
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-green-600">
              <CheckCircle className="h-5 w-5" />
              Booking Confirmed!
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="text-center">
              <div className="text-2xl font-bold text-green-600 mb-2">
                Booking ID: {bookingId}
              </div>
              <p className="text-muted-foreground">
                Your booking has been confirmed. You will receive a confirmation
                email shortly.
              </p>
            </div>

            <div className="bg-accent/50 p-4 rounded-lg">
              <h4 className="font-semibold mb-3">Ticket Details</h4>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
                <div>
                  <div className="text-muted-foreground">Passenger Name</div>
                  <div className="font-medium">{passengerDetails.name}</div>
                </div>
                <div>
                  <div className="text-muted-foreground">Route</div>
                  <div className="font-medium">
                    {selectedRoute?.from} → {selectedRoute?.to}
                  </div>
                </div>
                <div>
                  <div className="text-muted-foreground">Bus</div>
                  <div className="font-medium">{selectedBus?.id}</div>
                </div>
                <div>
                  <div className="text-muted-foreground">Departure</div>
                  <div className="font-medium">
                    {selectedBus?.departureTime}
                  </div>
                </div>
                <div>
                  <div className="text-muted-foreground">Seats</div>
                  <div className="font-medium">{selectedSeats.join(", ")}</div>
                </div>
                <div>
                  <div className="text-muted-foreground">Total Paid</div>
                  <div className="font-medium">₹{calculateTotal()}</div>
                </div>
              </div>
            </div>

            <div className="flex gap-2">
              <Button variant="outline" className="flex-1">
                <Download className="h-4 w-4 mr-2" />
                Download Ticket
              </Button>
              <Button onClick={resetBooking} className="flex-1">
                <Ticket className="h-4 w-4 mr-2" />
                Book Another Ticket
              </Button>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
};

export default BookingSystem;
