import React from 'react';
import { Link } from 'react-router-dom';
import { 
  Camera, 
  AlertTriangle, 
  ShoppingCart, 
  Gift,   // changed icon
  Truck, 
  MessageCircle,
  ArrowRight
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import heroImage from '@/assets/hero-image.jpg';
import pureCityLogo from '../assets/purecity.png';  

const Index = () => {
  const features = [
    {
      icon: Camera,
      title: 'Smart Segregation',
      description: 'AI-powered waste classification',
      path: '/segregation',
      color: 'text-primary'
    },
    {
      icon: AlertTriangle,
      title: 'Report Issues',
      description: 'Crowdsource waste management',
      path: '/reporting',
      color: 'text-destructive'
    },
    {
      icon: ShoppingCart,
      title: 'Marketplace',
      description: 'Buy & sell recyclables',
      path: '/marketplace',
      color: 'text-secondary'
    },
    {
      icon: Truck,
      title: 'Track Trucks',
      description: 'Real-time collection updates',
      path: '/tracking',
      color: 'text-tertiary'
    },
    {
      icon: Gift,
      title: 'Rewards',
      description: 'Earn & redeem points',
      path: '/Heatmap',
      color: 'text-primary'
    },
    {
      icon: MessageCircle,
      title: 'AI Assistant',
      description: 'Get instant help',
      path: '/chatbot',
      color: 'text-secondary'
    }
  ];

  return (
    <div className="min-h-screen pb-20">
      {/* Hero Section */}
      <div className="relative overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            src={heroImage} 
            alt="PureCity with colorful recycling bins"
            className="w-full h-80 object-cover opacity-20"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-background/80 via-background/60 to-background"></div>
        </div>
        
        <div className="relative z-10 px-4 py-12 text-center space-y-6">
          <div className="space-y-4">
            {/* PureCity Logo */}
            <div className="w-20 h-20 rounded-full bg-gradient-to-br from-primary to-secondary mx-auto flex items-center justify-center animate-float overflow-hidden">
              <img src={pureCityLogo} alt="PureCity Logo" className="w-12 h-12 object-contain" />
            </div>

            <h1 className="text-4xl font-bold text-foreground">
              <span className="bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
               PureCity
              </span>
            </h1>
            <p className="text-muted-foreground max-w-sm mx-auto">
              AI-powered waste management for a cleaner, sustainable city
            </p>
          </div>
        </div>
      </div>

      {/* Features Grid */}
      <div className="px-4 space-y-6">
        <h2 className="text-2xl font-bold text-center text-foreground">Features</h2>
        
        <div className="max-w-md mx-auto grid grid-cols-1 gap-4">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <Link key={index} to={feature.path}>
                <Card className="glass-card hover:scale-105 transition-all duration-300 cursor-pointer border-0 shadow-lg">
                  <CardHeader className="pb-2">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <div className="p-2 rounded-lg bg-muted/50">
                          <Icon className={`w-5 h-5 ${feature.color}`} />
                        </div>
                        <div>
                          <CardTitle className="text-base">{feature.title}</CardTitle>
                          <CardDescription className="text-sm">
                            {feature.description}
                          </CardDescription>
                        </div>
                      </div>
                      <ArrowRight className="w-4 h-4 text-muted-foreground" />
                    </div>
                  </CardHeader>
                </Card>
              </Link>
            );
          })}
        </div>

        {/* Quick Actions */}
        <div className="max-w-md mx-auto space-y-4">
          <h3 className="text-lg font-semibold text-center text-foreground">Quick Actions</h3>
          <div className="grid grid-cols-2 gap-3">
            <Link to="/segregation">
              <Button className="w-full h-16 bg-gradient-to-r from-primary to-primary/80 hover:from-primary/90 hover:to-primary/70 text-white">
                <div className="text-center">
                  <Camera className="w-5 h-5 mx-auto mb-1" />
                  <span className="text-sm font-medium">Classify Now</span>
                </div>
              </Button>
            </Link>
            <Link to="/reporting">
              <Button 
                variant="outline" 
                className="w-full h-16 border-2 border-muted hover:border-primary/50 hover:bg-primary/5"
              >
                <div className="text-center">
                  <AlertTriangle className="w-5 h-5 mx-auto mb-1" />
                  <span className="text-sm font-medium">Report Issue</span>
                </div>
              </Button>
            </Link>
          </div>
        </div>

        {/* Info Cards */}
        <div className="max-w-md mx-auto space-y-4">
          <Card className="glass-card bg-gradient-to-r from-primary/10 to-secondary/10 border-0">
            <CardContent className="p-4 text-center">
              <h4 className="font-semibold text-foreground mb-2">🌱 Eco Impact</h4>
              <p className="text-sm text-muted-foreground">
                Every correctly segregated item helps reduce landfill waste by up to 60%
              </p>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default Index;
