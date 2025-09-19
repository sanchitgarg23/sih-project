import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Switch } from "@/components/ui/switch";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { useToast } from "@/components/ui/use-toast";
import { useSystemMetrics } from "@/hooks/useWebSocket";
import {
  Shield,
  Users,
  Bus,
  AlertTriangle,
  Settings,
  Database,
  Activity,
  Lock,
  UserPlus,
  RefreshCw,
  Download,
  Upload,
  Server,
  Wifi,
  Power,
  Plus,
  Edit,
  Trash2,
  Save,
  CheckCircle,
  Clock,
} from "lucide-react";

const AdminPanel = () => {
  const { toast } = useToast();
  const systemMetrics = useSystemMetrics();
  const [systemStatus, setSystemStatus] = useState("operational");
  const [isAddUserOpen, setIsAddUserOpen] = useState(false);
  const [isAddBusOpen, setIsAddBusOpen] = useState(false);
  const [newUser, setNewUser] = useState({
    name: "",
    email: "",
    role: "",
    department: "",
  });
  const [newBus, setNewBus] = useState({
    id: "",
    route: "",
    capacity: "",
    type: "",
    driver: "",
  });
  const [users, setUsers] = useState([
    {
      id: 1,
      name: "Rajesh Kumar",
      email: "rajesh@punjab.gov.in",
      role: "Admin",
      department: "Operations",
      status: "Active",
    },
    {
      id: 2,
      name: "Priya Singh",
      email: "priya@punjab.gov.in",
      role: "Operator",
      department: "Dispatch",
      status: "Active",
    },
    {
      id: 3,
      name: "Amit Sharma",
      email: "amit@punjab.gov.in",
      role: "Analyst",
      department: "Analytics",
      status: "Inactive",
    },
  ]);
  const [buses, setBuses] = useState([
    {
      id: "PB-001",
      route: "Jalandhar → Amritsar",
      capacity: 40,
      type: "AC Deluxe",
      driver: "Harpreet Singh",
      status: "Active",
    },
    {
      id: "PB-002",
      route: "Ludhiana → Chandigarh",
      capacity: 35,
      type: "Non-AC",
      driver: "Manpreet Kaur",
      status: "Active",
    },
    {
      id: "PB-003",
      route: "Amritsar → Pathankot",
      capacity: 42,
      type: "AC Sleeper",
      driver: "Gurdeep Singh",
      status: "Maintenance",
    },
  ]);

  const systemStats = [
    {
      title: "System Uptime",
      value: "99.97%",
      subtitle: "Last 30 days",
      icon: Activity,
      color: "text-success",
    },
    {
      title: "Active Users",
      value: "1,247",
      subtitle: "Connected now",
      icon: Users,
      color: "text-primary",
    },
    {
      title: "GPS Devices",
      value: "247/250",
      subtitle: "Online buses",
      icon: Bus,
      color: "text-success",
    },
    {
      title: "Data Storage",
      value: "67%",
      subtitle: "Database usage",
      icon: Database,
      color: "text-warning",
    },
  ];

  // Handler functions
  const handleAddUser = () => {
    if (!newUser.name || !newUser.email || !newUser.role) {
      toast({
        title: "Error",
        description: "Please fill in all required fields",
        variant: "destructive",
      });
      return;
    }

    const user = {
      id: users.length + 1,
      ...newUser,
      status: "Active",
    };

    setUsers((prev) => [...prev, user]);
    setNewUser({ name: "", email: "", role: "", department: "" });
    setIsAddUserOpen(false);

    toast({
      title: "Success",
      description: "User added successfully",
    });
  };

  const handleAddBus = () => {
    if (!newBus.id || !newBus.route || !newBus.capacity) {
      toast({
        title: "Error",
        description: "Please fill in all required fields",
        variant: "destructive",
      });
      return;
    }

    const bus = {
      ...newBus,
      capacity: parseInt(newBus.capacity),
      status: "Active",
    };

    setBuses((prev) => [...prev, bus]);
    setNewBus({ id: "", route: "", capacity: "", type: "", driver: "" });
    setIsAddBusOpen(false);

    toast({
      title: "Success",
      description: "Bus added successfully",
    });
  };

  const handleDeleteUser = (id: number) => {
    setUsers((prev) => prev.filter((user) => user.id !== id));
    toast({
      title: "Success",
      description: "User deleted successfully",
    });
  };

  const handleDeleteBus = (id: string) => {
    setBuses((prev) => prev.filter((bus) => bus.id !== id));
    toast({
      title: "Success",
      description: "Bus deleted successfully",
    });
  };

  const handleSystemStatusChange = (newStatus: string) => {
    setSystemStatus(newStatus);
    toast({
      title: "System Status Updated",
      description: `System status changed to ${newStatus}`,
    });
  };

  const alerts = [
    {
      type: "critical",
      title: "Bus PB-3921 GPS Offline",
      description: "Lost connection 15 minutes ago on Amritsar-Pathankot route",
      timestamp: "2 min ago",
    },
    {
      type: "warning",
      title: "High Server Load",
      description: "API response time increased by 23% in last hour",
      timestamp: "8 min ago",
    },
    {
      type: "info",
      title: "Scheduled Maintenance",
      description: "Database optimization completed successfully",
      timestamp: "1 hour ago",
    },
  ];

  const userAccounts = [
    {
      name: "Rajesh Kumar",
      role: "Transport Officer",
      department: "PRTC Jalandhar",
      lastActive: "Active now",
      status: "active",
    },
    {
      name: "Priya Singh",
      role: "Route Manager",
      department: "PUNBUS Ludhiana",
      lastActive: "2 hours ago",
      status: "active",
    },
    {
      name: "Amit Sharma",
      role: "System Admin",
      department: "IT Department",
      lastActive: "1 day ago",
      status: "inactive",
    },
  ];

  const getAlertColor = (type: string) => {
    switch (type) {
      case "critical":
        return "destructive";
      case "warning":
        return "secondary";
      case "info":
        return "default";
      default:
        return "secondary";
    }
  };

  return (
    <div className="p-6 space-y-8">
      <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center justify-between">
        <div className="space-y-1">
          <h1 className="text-3xl font-bold text-foreground">
            Admin Control Panel
          </h1>
          <p className="text-muted-foreground">
            System administration and monitoring
          </p>
        </div>
        <div className="flex items-center gap-3">
          <Badge
            variant={systemStatus === "operational" ? "default" : "destructive"}
          >
            {systemStatus === "operational"
              ? "System Operational"
              : "System Issues"}
          </Badge>
          <Button variant="outline" size="sm">
            <RefreshCw className="h-4 w-4 mr-1" />
            Refresh
          </Button>
        </div>
      </div>

      {/* System Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {systemStats.map((stat, index) => (
          <Card key={index}>
            <CardHeader className="pb-3">
              <div className="flex items-center justify-between">
                <CardTitle className="text-sm font-medium text-muted-foreground">
                  {stat.title}
                </CardTitle>
                <stat.icon className={`h-5 w-5 ${stat.color}`} />
              </div>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-foreground mb-1">
                {stat.value}
              </div>
              <p className="text-xs text-muted-foreground">{stat.subtitle}</p>
            </CardContent>
          </Card>
        ))}
      </div>

      <Tabs defaultValue="monitoring" className="space-y-6">
        <TabsList className="grid w-full grid-cols-5">
          <TabsTrigger value="monitoring">System Monitoring</TabsTrigger>
          <TabsTrigger value="users">User Management</TabsTrigger>
          <TabsTrigger value="buses">Bus Management</TabsTrigger>
          <TabsTrigger value="data">Data Management</TabsTrigger>
          <TabsTrigger value="settings">System Settings</TabsTrigger>
        </TabsList>

        <TabsContent value="monitoring" className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* System Alerts */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <AlertTriangle className="h-5 w-5 text-warning" />
                  <span>System Alerts</span>
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                {alerts.map((alert, index) => (
                  <div
                    key={index}
                    className="p-3 rounded-lg border border-border"
                  >
                    <div className="flex items-start justify-between mb-2">
                      <h4 className="font-semibold text-sm text-foreground">
                        {alert.title}
                      </h4>
                      <Badge
                        variant={getAlertColor(alert.type) as any}
                        className="text-xs"
                      >
                        {alert.type}
                      </Badge>
                    </div>
                    <p className="text-xs text-muted-foreground mb-2">
                      {alert.description}
                    </p>
                    <p className="text-xs text-muted-foreground">
                      {alert.timestamp}
                    </p>
                  </div>
                ))}
              </CardContent>
            </Card>

            {/* System Performance */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <Activity className="h-5 w-5 text-primary" />
                  <span>Performance Monitor</span>
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span>CPU Usage</span>
                    <span className="font-medium">34%</span>
                  </div>
                  <div className="w-full bg-muted rounded-full h-2">
                    <div
                      className="bg-primary h-2 rounded-full"
                      style={{ width: "34%" }}
                    ></div>
                  </div>
                </div>

                <div className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span>Memory Usage</span>
                    <span className="font-medium">67%</span>
                  </div>
                  <div className="w-full bg-muted rounded-full h-2">
                    <div
                      className="bg-warning h-2 rounded-full"
                      style={{ width: "67%" }}
                    ></div>
                  </div>
                </div>

                <div className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span>Network Traffic</span>
                    <span className="font-medium">45%</span>
                  </div>
                  <div className="w-full bg-muted rounded-full h-2">
                    <div
                      className="bg-success h-2 rounded-full"
                      style={{ width: "45%" }}
                    ></div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          <Card>
            <CardHeader>
              <CardTitle>System Components Status</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="p-4 rounded-lg border border-border text-center">
                  <Server className="h-8 w-8 mx-auto mb-2 text-success" />
                  <div className="font-semibold text-foreground">
                    Database Server
                  </div>
                  <Badge variant="default" className="mt-1">
                    Online
                  </Badge>
                </div>

                <div className="p-4 rounded-lg border border-border text-center">
                  <Wifi className="h-8 w-8 mx-auto mb-2 text-success" />
                  <div className="font-semibold text-foreground">
                    GPS Services
                  </div>
                  <Badge variant="default" className="mt-1">
                    Connected
                  </Badge>
                </div>

                <div className="p-4 rounded-lg border border-border text-center">
                  <Power className="h-8 w-8 mx-auto mb-2 text-warning" />
                  <div className="font-semibold text-foreground">
                    Backup Systems
                  </div>
                  <Badge variant="secondary" className="mt-1">
                    Standby
                  </Badge>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="users" className="space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-lg font-semibold">User Management</h3>
            <Dialog open={isAddUserOpen} onOpenChange={setIsAddUserOpen}>
              <DialogTrigger asChild>
                <Button>
                  <Plus className="h-4 w-4 mr-2" />
                  Add User
                </Button>
              </DialogTrigger>
              <DialogContent>
                <DialogHeader>
                  <DialogTitle>Add New User</DialogTitle>
                  <DialogDescription>
                    Create a new user account for the system
                  </DialogDescription>
                </DialogHeader>
                <div className="space-y-4">
                  <div>
                    <Label htmlFor="userName">Full Name *</Label>
                    <Input
                      id="userName"
                      value={newUser.name}
                      onChange={(e) =>
                        setNewUser((prev) => ({
                          ...prev,
                          name: e.target.value,
                        }))
                      }
                      placeholder="Enter full name"
                    />
                  </div>
                  <div>
                    <Label htmlFor="userEmail">Email *</Label>
                    <Input
                      id="userEmail"
                      type="email"
                      value={newUser.email}
                      onChange={(e) =>
                        setNewUser((prev) => ({
                          ...prev,
                          email: e.target.value,
                        }))
                      }
                      placeholder="Enter email address"
                    />
                  </div>
                  <div>
                    <Label htmlFor="userRole">Role *</Label>
                    <Select
                      value={newUser.role}
                      onValueChange={(value) =>
                        setNewUser((prev) => ({ ...prev, role: value }))
                      }
                    >
                      <SelectTrigger>
                        <SelectValue placeholder="Select role" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="Admin">Administrator</SelectItem>
                        <SelectItem value="Operator">Operator</SelectItem>
                        <SelectItem value="Analyst">Analyst</SelectItem>
                        <SelectItem value="Driver">Driver</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div>
                    <Label htmlFor="userDepartment">Department</Label>
                    <Select
                      value={newUser.department}
                      onValueChange={(value) =>
                        setNewUser((prev) => ({ ...prev, department: value }))
                      }
                    >
                      <SelectTrigger>
                        <SelectValue placeholder="Select department" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="Operations">Operations</SelectItem>
                        <SelectItem value="Dispatch">Dispatch</SelectItem>
                        <SelectItem value="Analytics">Analytics</SelectItem>
                        <SelectItem value="Maintenance">Maintenance</SelectItem>
                        <SelectItem value="Customer Service">
                          Customer Service
                        </SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="flex gap-2">
                    <Button
                      variant="outline"
                      onClick={() => setIsAddUserOpen(false)}
                      className="flex-1"
                    >
                      Cancel
                    </Button>
                    <Button onClick={handleAddUser} className="flex-1">
                      <Save className="h-4 w-4 mr-2" />
                      Add User
                    </Button>
                  </div>
                </div>
              </DialogContent>
            </Dialog>
          </div>

          <Card>
            <CardContent className="p-0">
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead className="border-b">
                    <tr>
                      <th className="text-left p-4 font-medium">Name</th>
                      <th className="text-left p-4 font-medium">Email</th>
                      <th className="text-left p-4 font-medium">Role</th>
                      <th className="text-left p-4 font-medium">Department</th>
                      <th className="text-left p-4 font-medium">Status</th>
                      <th className="text-left p-4 font-medium">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {users.map((user) => (
                      <tr key={user.id} className="border-b">
                        <td className="p-4">{user.name}</td>
                        <td className="p-4">{user.email}</td>
                        <td className="p-4">
                          <Badge variant="outline">{user.role}</Badge>
                        </td>
                        <td className="p-4">{user.department}</td>
                        <td className="p-4">
                          <Badge
                            variant={
                              user.status === "Active" ? "default" : "secondary"
                            }
                          >
                            {user.status}
                          </Badge>
                        </td>
                        <td className="p-4">
                          <div className="flex gap-2">
                            <Button variant="outline" size="sm">
                              <Edit className="h-3 w-3" />
                            </Button>
                            <Button
                              variant="outline"
                              size="sm"
                              onClick={() => handleDeleteUser(user.id)}
                            >
                              <Trash2 className="h-3 w-3" />
                            </Button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="buses" className="space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-lg font-semibold">Bus Management</h3>
            <Dialog open={isAddBusOpen} onOpenChange={setIsAddBusOpen}>
              <DialogTrigger asChild>
                <Button>
                  <Plus className="h-4 w-4 mr-2" />
                  Add Bus
                </Button>
              </DialogTrigger>
              <DialogContent>
                <DialogHeader>
                  <DialogTitle>Add New Bus</DialogTitle>
                  <DialogDescription>
                    Register a new bus in the fleet
                  </DialogDescription>
                </DialogHeader>
                <div className="space-y-4">
                  <div>
                    <Label htmlFor="busId">Bus ID *</Label>
                    <Input
                      id="busId"
                      value={newBus.id}
                      onChange={(e) =>
                        setNewBus((prev) => ({ ...prev, id: e.target.value }))
                      }
                      placeholder="e.g., PB-001"
                    />
                  </div>
                  <div>
                    <Label htmlFor="busRoute">Route *</Label>
                    <Input
                      id="busRoute"
                      value={newBus.route}
                      onChange={(e) =>
                        setNewBus((prev) => ({
                          ...prev,
                          route: e.target.value,
                        }))
                      }
                      placeholder="e.g., Jalandhar → Amritsar"
                    />
                  </div>
                  <div>
                    <Label htmlFor="busCapacity">Capacity *</Label>
                    <Input
                      id="busCapacity"
                      type="number"
                      value={newBus.capacity}
                      onChange={(e) =>
                        setNewBus((prev) => ({
                          ...prev,
                          capacity: e.target.value,
                        }))
                      }
                      placeholder="e.g., 40"
                    />
                  </div>
                  <div>
                    <Label htmlFor="busType">Bus Type</Label>
                    <Select
                      value={newBus.type}
                      onValueChange={(value) =>
                        setNewBus((prev) => ({ ...prev, type: value }))
                      }
                    >
                      <SelectTrigger>
                        <SelectValue placeholder="Select bus type" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="AC Deluxe">AC Deluxe</SelectItem>
                        <SelectItem value="AC Sleeper">AC Sleeper</SelectItem>
                        <SelectItem value="Non-AC">Non-AC</SelectItem>
                        <SelectItem value="Volvo">Volvo</SelectItem>
                        <SelectItem value="Mini Bus">Mini Bus</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div>
                    <Label htmlFor="busDriver">Driver Name</Label>
                    <Input
                      id="busDriver"
                      value={newBus.driver}
                      onChange={(e) =>
                        setNewBus((prev) => ({
                          ...prev,
                          driver: e.target.value,
                        }))
                      }
                      placeholder="Enter driver name"
                    />
                  </div>
                  <div className="flex gap-2">
                    <Button
                      variant="outline"
                      onClick={() => setIsAddBusOpen(false)}
                      className="flex-1"
                    >
                      Cancel
                    </Button>
                    <Button onClick={handleAddBus} className="flex-1">
                      <Save className="h-4 w-4 mr-2" />
                      Add Bus
                    </Button>
                  </div>
                </div>
              </DialogContent>
            </Dialog>
          </div>

          <Card>
            <CardContent className="p-0">
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead className="border-b">
                    <tr>
                      <th className="text-left p-4 font-medium">Bus ID</th>
                      <th className="text-left p-4 font-medium">Route</th>
                      <th className="text-left p-4 font-medium">Capacity</th>
                      <th className="text-left p-4 font-medium">Type</th>
                      <th className="text-left p-4 font-medium">Driver</th>
                      <th className="text-left p-4 font-medium">Status</th>
                      <th className="text-left p-4 font-medium">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {buses.map((bus) => (
                      <tr key={bus.id} className="border-b">
                        <td className="p-4 font-mono">{bus.id}</td>
                        <td className="p-4">{bus.route}</td>
                        <td className="p-4">{bus.capacity}</td>
                        <td className="p-4">
                          <Badge variant="outline">{bus.type}</Badge>
                        </td>
                        <td className="p-4">{bus.driver}</td>
                        <td className="p-4">
                          <Badge
                            variant={
                              bus.status === "Active"
                                ? "default"
                                : bus.status === "Maintenance"
                                ? "destructive"
                                : "secondary"
                            }
                          >
                            {bus.status}
                          </Badge>
                        </td>
                        <td className="p-4">
                          <div className="flex gap-2">
                            <Button variant="outline" size="sm">
                              <Edit className="h-3 w-3" />
                            </Button>
                            <Button
                              variant="outline"
                              size="sm"
                              onClick={() => handleDeleteBus(bus.id)}
                            >
                              <Trash2 className="h-3 w-3" />
                            </Button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="data" className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle>Data Backup</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="p-3 rounded-lg bg-success/10 border border-success/20">
                  <div className="text-sm font-medium text-success">
                    Last Backup: Today 3:00 AM
                  </div>
                  <div className="text-xs text-muted-foreground">
                    All systems backed up successfully
                  </div>
                </div>

                <div className="flex gap-2">
                  <Button className="flex-1">
                    <Download className="h-4 w-4 mr-2" />
                    Download Backup
                  </Button>
                  <Button variant="outline" className="flex-1">
                    <RefreshCw className="h-4 w-4 mr-2" />
                    Create Backup
                  </Button>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Data Import/Export</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <Button className="w-full justify-start">
                  <Upload className="h-4 w-4 mr-2" />
                  Import Route Data
                </Button>
                <Button variant="outline" className="w-full justify-start">
                  <Download className="h-4 w-4 mr-2" />
                  Export Analytics
                </Button>
                <Button variant="outline" className="w-full justify-start">
                  <Database className="h-4 w-4 mr-2" />
                  Database Cleanup
                </Button>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="settings" className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <Settings className="h-5 w-5" />
                  <span>System Configuration</span>
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="gpsInterval">GPS Update Interval</Label>
                  <Select defaultValue="30">
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="10">10 seconds</SelectItem>
                      <SelectItem value="30">30 seconds</SelectItem>
                      <SelectItem value="60">1 minute</SelectItem>
                      <SelectItem value="300">5 minutes</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="dataRetention">Data Retention Period</Label>
                  <Select defaultValue="90">
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="30">30 days</SelectItem>
                      <SelectItem value="90">90 days</SelectItem>
                      <SelectItem value="180">6 months</SelectItem>
                      <SelectItem value="365">1 year</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="alertThreshold">Alert Threshold (%)</Label>
                  <Input
                    id="alertThreshold"
                    type="number"
                    defaultValue="85"
                    min="50"
                    max="100"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="systemStatus">System Status</Label>
                  <Select
                    value={systemStatus}
                    onValueChange={handleSystemStatusChange}
                  >
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="operational">Operational</SelectItem>
                      <SelectItem value="maintenance">
                        Maintenance Mode
                      </SelectItem>
                      <SelectItem value="emergency">Emergency Mode</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="flex items-center justify-between">
                  <Label htmlFor="autoBackup">Auto Backup</Label>
                  <Switch id="autoBackup" defaultChecked />
                </div>

                <div className="flex items-center justify-between">
                  <Label htmlFor="realTimeAlerts">Real-time Alerts</Label>
                  <Switch id="realTimeAlerts" defaultChecked />
                </div>

                <Button
                  onClick={() =>
                    toast({
                      title: "Settings Saved",
                      description: "System configuration updated successfully",
                    })
                  }
                >
                  <Save className="h-4 w-4 mr-2" />
                  Save Settings
                </Button>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <Lock className="h-5 w-5" />
                  <span>Security Settings</span>
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="p-3 rounded-lg bg-success/10 border border-success/20">
                  <div className="text-sm font-medium text-success">
                    SSL Certificate Valid
                  </div>
                  <div className="text-xs text-muted-foreground">
                    Expires: March 15, 2025
                  </div>
                </div>

                <Button variant="outline" className="w-full">
                  <Shield className="h-4 w-4 mr-2" />
                  Security Audit
                </Button>

                <Button variant="outline" className="w-full">
                  <Lock className="h-4 w-4 mr-2" />
                  Update Passwords
                </Button>
              </CardContent>
            </Card>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
};

export default AdminPanel;
