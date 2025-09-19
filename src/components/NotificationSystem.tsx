import { useState, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { 
  Select, 
  SelectContent, 
  SelectItem, 
  SelectTrigger, 
  SelectValue 
} from "@/components/ui/select";
import { 
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Separator } from "@/components/ui/separator";
import { useToast } from "@/components/ui/use-toast";
import { 
  Bell, 
  BellOff, 
  Mail, 
  MessageSquare, 
  Phone,
  Settings,
  Send,
  Clock,
  AlertTriangle,
  CheckCircle,
  X
} from "lucide-react";

interface NotificationPreferences {
  pushNotifications: boolean;
  emailNotifications: boolean;
  smsNotifications: boolean;
  busDelays: boolean;
  routeAlerts: boolean;
  maintenanceUpdates: boolean;
  emergencyAlerts: boolean;
  emailAddress: string;
  phoneNumber: string;
}

interface Notification {
  id: string;
  type: 'info' | 'warning' | 'error' | 'success';
  title: string;
  message: string;
  timestamp: number;
  read: boolean;
  actionRequired?: boolean;
  busId?: string;
  routeId?: string;
}

const NotificationSystem = () => {
  const { toast } = useToast();
  const [notifications, setNotifications] = useState<Notification[]>([]);
  const [preferences, setPreferences] = useState<NotificationPreferences>({
    pushNotifications: true,
    emailNotifications: true,
    smsNotifications: false,
    busDelays: true,
    routeAlerts: true,
    maintenanceUpdates: true,
    emergencyAlerts: true,
    emailAddress: "",
    phoneNumber: "",
  });
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);
  const [customMessage, setCustomMessage] = useState("");
  const [selectedRecipients, setSelectedRecipients] = useState("all");

  // Simulate receiving notifications
  useEffect(() => {
    const interval = setInterval(() => {
      if (Math.random() > 0.7) { // 30% chance every 10 seconds
        const notificationTypes = [
          {
            type: 'warning' as const,
            title: 'Bus Delay Alert',
            message: 'Bus PB-2501 on Jalandhar → Amritsar route is running 15 minutes late due to heavy traffic.',
            busId: 'PB-2501'
          },
          {
            type: 'info' as const,
            title: 'Route Update',
            message: 'New express service added on Ludhiana → Chandigarh route starting tomorrow.',
            routeId: 'ludhiana-chandigarh'
          },
          {
            type: 'error' as const,
            title: 'Emergency Alert',
            message: 'Bus PB-3921 has broken down near Pathankot. Replacement bus dispatched.',
            busId: 'PB-3921',
            actionRequired: true
          },
          {
            type: 'success' as const,
            title: 'Service Restored',
            message: 'All buses on Amritsar → Pathankot route are now running on schedule.',
            routeId: 'amritsar-pathankot'
          }
        ];

        const randomNotification = notificationTypes[Math.floor(Math.random() * notificationTypes.length)];
        const newNotification: Notification = {
          id: `notif-${Date.now()}`,
          ...randomNotification,
          timestamp: Date.now(),
          read: false
        };

        setNotifications(prev => [newNotification, ...prev.slice(0, 19)]); // Keep only last 20

        // Show toast notification if push notifications are enabled
        if (preferences.pushNotifications) {
          toast({
            title: newNotification.title,
            description: newNotification.message,
            variant: newNotification.type === 'error' ? 'destructive' : 'default',
          });
        }
      }
    }, 10000); // Check every 10 seconds

    return () => clearInterval(interval);
  }, [preferences.pushNotifications, toast]);

  const markAsRead = (id: string) => {
    setNotifications(prev => 
      prev.map(notif => 
        notif.id === id ? { ...notif, read: true } : notif
      )
    );
  };

  const markAllAsRead = () => {
    setNotifications(prev => 
      prev.map(notif => ({ ...notif, read: true }))
    );
  };

  const deleteNotification = (id: string) => {
    setNotifications(prev => prev.filter(notif => notif.id !== id));
  };

  const clearAllNotifications = () => {
    setNotifications([]);
  };

  const sendCustomNotification = () => {
    if (!customMessage.trim()) return;

    const notification: Notification = {
      id: `custom-${Date.now()}`,
      type: 'info',
      title: 'System Announcement',
      message: customMessage,
      timestamp: Date.now(),
      read: false
    };

    setNotifications(prev => [notification, ...prev]);
    setCustomMessage("");
    
    toast({
      title: "Notification Sent",
      description: `Message sent to ${selectedRecipients === 'all' ? 'all users' : selectedRecipients}`,
    });
  };

  const updatePreferences = (key: keyof NotificationPreferences, value: boolean | string) => {
    setPreferences(prev => ({ ...prev, [key]: value }));
    toast({
      title: "Preferences Updated",
      description: "Your notification settings have been saved.",
    });
  };

  const unreadCount = notifications.filter(n => !n.read).length;

  const getNotificationIcon = (type: string) => {
    switch (type) {
      case 'warning': return <AlertTriangle className="h-4 w-4 text-orange-500" />;
      case 'error': return <AlertTriangle className="h-4 w-4 text-red-500" />;
      case 'success': return <CheckCircle className="h-4 w-4 text-green-500" />;
      default: return <Bell className="h-4 w-4 text-blue-500" />;
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-2">
          <Bell className="h-6 w-6" />
          <h2 className="text-2xl font-bold">Notifications</h2>
          {unreadCount > 0 && (
            <Badge variant="destructive">{unreadCount}</Badge>
          )}
        </div>
        
        <div className="flex items-center space-x-2">
          {unreadCount > 0 && (
            <Button variant="outline" size="sm" onClick={markAllAsRead}>
              Mark All Read
            </Button>
          )}
          <Button variant="outline" size="sm" onClick={clearAllNotifications}>
            Clear All
          </Button>
          <Dialog open={isSettingsOpen} onOpenChange={setIsSettingsOpen}>
            <DialogTrigger asChild>
              <Button variant="outline" size="sm">
                <Settings className="h-4 w-4 mr-2" />
                Settings
              </Button>
            </DialogTrigger>
            <DialogContent className="max-w-md">
              <DialogHeader>
                <DialogTitle>Notification Preferences</DialogTitle>
                <DialogDescription>
                  Configure how you want to receive notifications
                </DialogDescription>
              </DialogHeader>
              
              <div className="space-y-4">
                <div className="space-y-3">
                  <h4 className="font-medium">Notification Methods</h4>
                  
                  <div className="flex items-center justify-between">
                    <Label htmlFor="push">Push Notifications</Label>
                    <Switch
                      id="push"
                      checked={preferences.pushNotifications}
                      onCheckedChange={(checked) => updatePreferences('pushNotifications', checked)}
                    />
                  </div>
                  
                  <div className="flex items-center justify-between">
                    <Label htmlFor="email">Email Notifications</Label>
                    <Switch
                      id="email"
                      checked={preferences.emailNotifications}
                      onCheckedChange={(checked) => updatePreferences('emailNotifications', checked)}
                    />
                  </div>
                  
                  <div className="flex items-center justify-between">
                    <Label htmlFor="sms">SMS Notifications</Label>
                    <Switch
                      id="sms"
                      checked={preferences.smsNotifications}
                      onCheckedChange={(checked) => updatePreferences('smsNotifications', checked)}
                    />
                  </div>
                </div>

                <Separator />

                <div className="space-y-3">
                  <h4 className="font-medium">Notification Types</h4>
                  
                  <div className="flex items-center justify-between">
                    <Label htmlFor="delays">Bus Delays</Label>
                    <Switch
                      id="delays"
                      checked={preferences.busDelays}
                      onCheckedChange={(checked) => updatePreferences('busDelays', checked)}
                    />
                  </div>
                  
                  <div className="flex items-center justify-between">
                    <Label htmlFor="alerts">Route Alerts</Label>
                    <Switch
                      id="alerts"
                      checked={preferences.routeAlerts}
                      onCheckedChange={(checked) => updatePreferences('routeAlerts', checked)}
                    />
                  </div>
                  
                  <div className="flex items-center justify-between">
                    <Label htmlFor="maintenance">Maintenance Updates</Label>
                    <Switch
                      id="maintenance"
                      checked={preferences.maintenanceUpdates}
                      onCheckedChange={(checked) => updatePreferences('maintenanceUpdates', checked)}
                    />
                  </div>
                  
                  <div className="flex items-center justify-between">
                    <Label htmlFor="emergency">Emergency Alerts</Label>
                    <Switch
                      id="emergency"
                      checked={preferences.emergencyAlerts}
                      onCheckedChange={(checked) => updatePreferences('emergencyAlerts', checked)}
                    />
                  </div>
                </div>

                <Separator />

                <div className="space-y-3">
                  <h4 className="font-medium">Contact Information</h4>
                  
                  <div>
                    <Label htmlFor="emailAddr">Email Address</Label>
                    <Input
                      id="emailAddr"
                      type="email"
                      value={preferences.emailAddress}
                      onChange={(e) => updatePreferences('emailAddress', e.target.value)}
                      placeholder="your@email.com"
                    />
                  </div>
                  
                  <div>
                    <Label htmlFor="phone">Phone Number</Label>
                    <Input
                      id="phone"
                      type="tel"
                      value={preferences.phoneNumber}
                      onChange={(e) => updatePreferences('phoneNumber', e.target.value)}
                      placeholder="+91 98765 43210"
                    />
                  </div>
                </div>
              </div>
            </DialogContent>
          </Dialog>
        </div>
      </div>

      {/* Send Custom Notification (Admin) */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Send className="h-5 w-5" />
            Send Notification
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <Label htmlFor="recipients">Recipients</Label>
              <Select value={selectedRecipients} onValueChange={setSelectedRecipients}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Users</SelectItem>
                  <SelectItem value="passengers">Passengers Only</SelectItem>
                  <SelectItem value="drivers">Drivers Only</SelectItem>
                  <SelectItem value="admins">Administrators</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
          
          <div>
            <Label htmlFor="message">Message</Label>
            <Textarea
              id="message"
              value={customMessage}
              onChange={(e) => setCustomMessage(e.target.value)}
              placeholder="Enter your notification message..."
              rows={3}
            />
          </div>
          
          <Button onClick={sendCustomNotification} disabled={!customMessage.trim()}>
            <Send className="h-4 w-4 mr-2" />
            Send Notification
          </Button>
        </CardContent>
      </Card>

      {/* Notifications List */}
      <Card>
        <CardHeader>
          <CardTitle>Recent Notifications</CardTitle>
        </CardHeader>
        <CardContent>
          {notifications.length === 0 ? (
            <div className="text-center py-8 text-muted-foreground">
              <BellOff className="h-12 w-12 mx-auto mb-4 opacity-50" />
              <p>No notifications yet</p>
            </div>
          ) : (
            <div className="space-y-3">
              {notifications.map((notification) => (
                <div
                  key={notification.id}
                  className={`p-4 rounded-lg border transition-colors ${
                    notification.read ? 'bg-background' : 'bg-accent/50'
                  }`}
                >
                  <div className="flex items-start justify-between">
                    <div className="flex items-start space-x-3 flex-1">
                      {getNotificationIcon(notification.type)}
                      <div className="flex-1">
                        <div className="flex items-center justify-between mb-1">
                          <h4 className="font-medium text-sm">{notification.title}</h4>
                          <div className="flex items-center space-x-2">
                            <span className="text-xs text-muted-foreground">
                              {new Date(notification.timestamp).toLocaleTimeString()}
                            </span>
                            <Button
                              variant="ghost"
                              size="sm"
                              onClick={() => deleteNotification(notification.id)}
                              className="h-6 w-6 p-0"
                            >
                              <X className="h-3 w-3" />
                            </Button>
                          </div>
                        </div>
                        <p className="text-sm text-muted-foreground mb-2">
                          {notification.message}
                        </p>
                        <div className="flex items-center justify-between">
                          <div className="flex items-center space-x-2">
                            {notification.busId && (
                              <Badge variant="outline" className="text-xs">
                                Bus: {notification.busId}
                              </Badge>
                            )}
                            {notification.routeId && (
                              <Badge variant="outline" className="text-xs">
                                Route: {notification.routeId}
                              </Badge>
                            )}
                            {notification.actionRequired && (
                              <Badge variant="destructive" className="text-xs">
                                Action Required
                              </Badge>
                            )}
                          </div>
                          {!notification.read && (
                            <Button
                              variant="ghost"
                              size="sm"
                              onClick={() => markAsRead(notification.id)}
                              className="text-xs"
                            >
                              Mark as Read
                            </Button>
                          )}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
};

export default NotificationSystem;
