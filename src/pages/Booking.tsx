import BookingSystem from "@/components/BookingSystem";

const Booking = () => {
  // Mock route data for Punjab
  const routes = [
    {
      id: "jalandhar-amritsar",
      from: "Jalandhar",
      to: "Amritsar",
      duration: "2h 30m",
      distance: "85 km",
      price: 120,
      buses: [
        {
          id: "PB-JA-001",
          departureTime: "06:00 AM",
          arrivalTime: "08:30 AM",
          availableSeats: 25,
          totalSeats: 40,
          busType: "AC Sleeper",
          amenities: ["AC", "WiFi", "Charging Port", "Water"],
          price: 150,
        },
        {
          id: "PB-JA-002",
          departureTime: "08:00 AM",
          arrivalTime: "10:30 AM",
          availableSeats: 18,
          totalSeats: 35,
          busType: "Non-AC Seater",
          amenities: ["Charging Port", "Water"],
          price: 120,
        },
        {
          id: "PB-JA-003",
          departureTime: "10:00 AM",
          arrivalTime: "12:30 PM",
          availableSeats: 32,
          totalSeats: 40,
          busType: "AC Seater",
          amenities: ["AC", "Charging Port", "Water", "Snacks"],
          price: 135,
        },
        {
          id: "PB-JA-004",
          departureTime: "02:00 PM",
          arrivalTime: "04:30 PM",
          availableSeats: 12,
          totalSeats: 35,
          busType: "Deluxe AC",
          amenities: ["AC", "WiFi", "Charging Port", "Water", "Entertainment"],
          price: 180,
        },
      ],
    },
    {
      id: "ludhiana-chandigarh",
      from: "Ludhiana",
      to: "Chandigarh",
      duration: "3h 15m",
      distance: "110 km",
      price: 140,
      buses: [
        {
          id: "PB-LC-001",
          departureTime: "05:30 AM",
          arrivalTime: "08:45 AM",
          availableSeats: 28,
          totalSeats: 42,
          busType: "AC Sleeper",
          amenities: ["AC", "WiFi", "Charging Port", "Water", "Blanket"],
          price: 170,
        },
        {
          id: "PB-LC-002",
          departureTime: "07:30 AM",
          arrivalTime: "10:45 AM",
          availableSeats: 22,
          totalSeats: 38,
          busType: "AC Seater",
          amenities: ["AC", "Charging Port", "Water"],
          price: 140,
        },
        {
          id: "PB-LC-003",
          departureTime: "12:00 PM",
          arrivalTime: "03:15 PM",
          availableSeats: 35,
          totalSeats: 40,
          busType: "Non-AC Seater",
          amenities: ["Charging Port", "Water"],
          price: 110,
        },
      ],
    },
    {
      id: "amritsar-pathankot",
      from: "Amritsar",
      to: "Pathankot",
      duration: "2h 45m",
      distance: "95 km",
      price: 130,
      buses: [
        {
          id: "PB-AP-001",
          departureTime: "06:30 AM",
          arrivalTime: "09:15 AM",
          availableSeats: 20,
          totalSeats: 35,
          busType: "AC Seater",
          amenities: ["AC", "Charging Port", "Water"],
          price: 130,
        },
        {
          id: "PB-AP-002",
          departureTime: "11:00 AM",
          arrivalTime: "01:45 PM",
          availableSeats: 15,
          totalSeats: 30,
          busType: "Deluxe AC",
          amenities: ["AC", "WiFi", "Charging Port", "Water", "Snacks"],
          price: 160,
        },
        {
          id: "PB-AP-003",
          departureTime: "04:00 PM",
          arrivalTime: "06:45 PM",
          availableSeats: 30,
          totalSeats: 40,
          busType: "Non-AC Seater",
          amenities: ["Charging Port", "Water"],
          price: 100,
        },
      ],
    },
    {
      id: "chandigarh-patiala",
      from: "Chandigarh",
      to: "Patiala",
      duration: "1h 45m",
      distance: "65 km",
      price: 90,
      buses: [
        {
          id: "PB-CP-001",
          departureTime: "07:00 AM",
          arrivalTime: "08:45 AM",
          availableSeats: 25,
          totalSeats: 35,
          busType: "AC Seater",
          amenities: ["AC", "Charging Port", "Water"],
          price: 90,
        },
        {
          id: "PB-CP-002",
          departureTime: "09:30 AM",
          arrivalTime: "11:15 AM",
          availableSeats: 18,
          totalSeats: 30,
          busType: "Non-AC Seater",
          amenities: ["Charging Port", "Water"],
          price: 70,
        },
        {
          id: "PB-CP-003",
          departureTime: "01:00 PM",
          arrivalTime: "02:45 PM",
          availableSeats: 32,
          totalSeats: 40,
          busType: "AC Seater",
          amenities: ["AC", "WiFi", "Charging Port", "Water"],
          price: 95,
        },
        {
          id: "PB-CP-004",
          departureTime: "05:30 PM",
          arrivalTime: "07:15 PM",
          availableSeats: 28,
          totalSeats: 35,
          busType: "Deluxe AC",
          amenities: ["AC", "WiFi", "Charging Port", "Water", "Entertainment"],
          price: 120,
        },
      ],
    },
    {
      id: "patiala-bathinda",
      from: "Patiala",
      to: "Bathinda",
      duration: "2h 20m",
      distance: "75 km",
      price: 110,
      buses: [
        {
          id: "PB-PB-001",
          departureTime: "06:00 AM",
          arrivalTime: "08:20 AM",
          availableSeats: 22,
          totalSeats: 35,
          busType: "AC Seater",
          amenities: ["AC", "Charging Port", "Water"],
          price: 110,
        },
        {
          id: "PB-PB-002",
          departureTime: "10:00 AM",
          arrivalTime: "12:20 PM",
          availableSeats: 30,
          totalSeats: 40,
          busType: "Non-AC Seater",
          amenities: ["Charging Port", "Water"],
          price: 85,
        },
        {
          id: "PB-PB-003",
          departureTime: "03:00 PM",
          arrivalTime: "05:20 PM",
          availableSeats: 16,
          totalSeats: 30,
          busType: "Deluxe AC",
          amenities: ["AC", "WiFi", "Charging Port", "Water", "Snacks"],
          price: 140,
        },
      ],
    },
  ];

  return (
    <div className="p-6 space-y-8">
      <div className="text-center space-y-2">
        <h1 className="text-3xl font-bold text-foreground">
          Book Your Bus Ticket
        </h1>
        <p className="text-muted-foreground">
          Easy and convenient bus booking for Punjab routes
        </p>
      </div>

      <BookingSystem routes={routes} />
    </div>
  );
};

export default Booking;
