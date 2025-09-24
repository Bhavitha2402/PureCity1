import React, { useState, useEffect } from 'react';
import { Truck, MapPin, Clock, Battery, AlertCircle } from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { Badge } from '@/components/ui/badge';

const Tracking = () => {
  const [trucks, setTrucks] = useState([
    {
      id: 'TK001',
      driver: 'Rajesh Kumar',
      route: 'Sector 15-20',
      location: { lat: 28.4595, lng: 77.0266, name: 'Sector 18, Gurugram' },
      capacity: 75,
      status: 'collecting',
      lastUpdate: '2 mins ago',
      nextStop: 'Sector 19 Market',
      eta: '15 mins'
    },
    {
      id: 'TK002', 
      driver: 'Suresh Singh',
      route: 'Sector 21-25',
      location: { lat: 28.4089, lng: 77.0697, name: 'Sector 23, Gurugram' },
      capacity: 45,
      status: 'en-route',
      lastUpdate: '5 mins ago',
      nextStop: 'Disposal Site',
      eta: '25 mins'
    },
    {
      id: 'TK003',
      driver: 'Amit Sharma', 
      route: 'Sector 10-14',
      location: { lat: 28.4744, lng: 77.0669, name: 'Sector 12, Gurugram' },
      capacity: 90,
      status: 'full',
      lastUpdate: '1 min ago',
      nextStop: 'Processing Plant',
      eta: '40 mins'
    }
  ]);

  // Simulate real-time updates
  useEffect(() => {
    const interval = setInterval(() => {
      setTrucks(prevTrucks => 
        prevTrucks.map(truck => ({
          ...truck,
          capacity: Math.min(100, truck.capacity + Math.random() * 2),
          lastUpdate: '1 min ago'
        }))
      );
    }, 30000);

    return () => clearInterval(interval);
  }, []);

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'collecting': return 'bg-primary text-primary-foreground';
      case 'en-route': return 'bg-secondary text-secondary-foreground';
      case 'full': return 'bg-tertiary text-tertiary-foreground';
      case 'maintenance': return 'bg-destructive text-destructive-foreground';
      default: return 'bg-muted text-muted-foreground';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'collecting': return <MapPin className="w-4 h-4" />;
      case 'en-route': return <Truck className="w-4 h-4" />;
      case 'full': return <AlertCircle className="w-4 h-4" />;
      default: return <Clock className="w-4 h-4" />;
    }
  };

  const getCapacityColor = (capacity: number) => {
    if (capacity >= 90) return 'bg-red-500';
    if (capacity >= 70) return 'bg-orange-500';
    if (capacity >= 40) return 'bg-yellow-500';
    return 'bg-green-500';
  };

  return (
    <div className="min-h-screen p-4 pb-20">
      <div className="max-w-md mx-auto space-y-6">
        <div className="text-center space-y-2">
          <h1 className="text-3xl font-bold text-foreground">Truck Tracking</h1>
          <p className="text-muted-foreground">Real-time waste collection monitoring</p>
        </div>

        {/* Map Placeholder */}
        <Card className="glass-card">
          <CardContent className="p-4">
            <div className="h-48 bg-muted/30 rounded-lg flex items-center justify-center relative overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-br from-primary/20 to-secondary/20"></div>
              <div className="text-center space-y-2 relative z-10">
                <MapPin className="w-12 h-12 text-primary mx-auto" />
                <p className="text-sm font-medium">Interactive Map</p>
                <p className="text-xs text-muted-foreground">
                  {trucks.filter(t => t.status === 'collecting').length} trucks active
                </p>
              </div>
              
              {/* Simulated truck markers */}
              <div className="absolute top-4 right-4 w-3 h-3 bg-primary rounded-full animate-pulse"></div>
              <div className="absolute bottom-8 left-6 w-3 h-3 bg-secondary rounded-full animate-pulse"></div>
              <div className="absolute top-12 left-1/3 w-3 h-3 bg-tertiary rounded-full animate-pulse"></div>
            </div>
          </CardContent>
        </Card>

        {/* Fleet Overview */}
        <div className="grid grid-cols-3 gap-4">
          <Card className="glass-card text-center">
            <CardContent className="p-4">
              <div className="space-y-2">
                <Truck className="w-6 h-6 text-primary mx-auto" />
                <p className="text-lg font-bold">{trucks.length}</p>
                <p className="text-xs text-muted-foreground">Total Trucks</p>
              </div>
            </CardContent>
          </Card>
          
          <Card className="glass-card text-center">
            <CardContent className="p-4">
              <div className="space-y-2">
                <MapPin className="w-6 h-6 text-secondary mx-auto" />
                <p className="text-lg font-bold">
                  {trucks.filter(t => t.status === 'collecting').length}
                </p>
                <p className="text-xs text-muted-foreground">Active</p>
              </div>
            </CardContent>
          </Card>
          
          <Card className="glass-card text-center">
            <CardContent className="p-4">
              <div className="space-y-2">
                <Battery className="w-6 h-6 text-tertiary mx-auto" />
                <p className="text-lg font-bold">
                  {Math.round(trucks.reduce((acc, truck) => acc + truck.capacity, 0) / trucks.length)}%
                </p>
                <p className="text-xs text-muted-foreground">Avg Capacity</p>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Truck List */}
        <div className="space-y-4">
          <h2 className="text-xl font-semibold text-center">Fleet Status</h2>
          
          {trucks.map((truck) => (
            <Card key={truck.id} className="glass-card">
              <CardHeader className="pb-2">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Truck className="w-5 h-5 text-primary" />
                    <div>
                      <CardTitle className="text-base">{truck.id}</CardTitle>
                      <CardDescription className="text-sm">
                        {truck.driver}
                      </CardDescription>
                    </div>
                  </div>
                  <Badge className={getStatusColor(truck.status)}>
                    <div className="flex items-center gap-1">
                      {getStatusIcon(truck.status)}
                      {truck.status}
                    </div>
                  </Badge>
                </div>
              </CardHeader>
              
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <div className="flex justify-between items-center text-sm">
                    <span className="text-muted-foreground">Capacity</span>
                    <span className="font-medium">{Math.round(truck.capacity)}%</span>
                  </div>
                  <Progress 
                    value={truck.capacity} 
                    className={`h-2 ${getCapacityColor(truck.capacity)}`}
                  />
                </div>
                
                <div className="grid grid-cols-1 gap-3 text-sm">
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Route:</span>
                    <span className="font-medium">{truck.route}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Location:</span>
                    <span className="font-medium text-right">{truck.location.name}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Next Stop:</span>
                    <span className="font-medium">{truck.nextStop}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">ETA:</span>
                    <span className="font-medium text-primary">{truck.eta}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Last Update:</span>
                    <span className="text-xs text-muted-foreground">{truck.lastUpdate}</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Route Optimization */}
        <Card className="glass-card bg-gradient-to-r from-primary/10 to-secondary/10 border-0">
          <CardContent className="p-4 text-center">
            <h4 className="font-semibold text-foreground mb-2">🚛 Smart Routing</h4>
            <p className="text-sm text-muted-foreground">
              AI-optimized routes reduce collection time by 35% and fuel consumption by 20%
            </p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default Tracking;