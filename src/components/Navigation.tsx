import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { 
  Camera, 
  AlertTriangle, 
  ShoppingCart, 
  Map, 
  Truck, 
  MessageCircle,
  Home,
  User // 👈 import User icon
} from 'lucide-react';

const Navigation = () => {
  const location = useLocation();

  const navItems = [
    { path: '/', icon: Home, label: 'Home' },
    { path: '/segregation', icon: Camera, label: 'Segregate' },
    { path: '/reporting', icon: AlertTriangle, label: 'Report' },
    { path: '/marketplace', icon: ShoppingCart, label: 'Market' },
    { path: '/tracking', icon: Truck, label: 'Trucks' },
    { path: '/rewards', icon: Map, label: 'Rewards' },   // 👈 changed path name from /heatmap to /rewards
    { path: '/chatbot', icon: MessageCircle, label: 'Chat' },
    { path: '/Profile', icon: User, label: 'Profile' },  // 👈 NEW Profile nav item
  ];

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-50 glass-card border-t bg-card/90 backdrop-blur-lg">
      <div className="flex justify-around items-center h-16 max-w-md mx-auto">
        {navItems.map(({ path, icon: Icon, label }) => {
          const isActive = location.pathname === path;
          
          return (
            <Link
              key={path}
              to={path}
              className={`flex flex-col items-center justify-center p-2 rounded-lg transition-all duration-300 ${
                isActive 
                  ? 'text-primary bg-primary/10 scale-105' 
                  : 'text-muted-foreground hover:text-foreground hover:bg-muted/50'
              }`}
            >
              <Icon 
                size={20} 
                className={`mb-1 ${isActive ? 'animate-pulse-slow' : ''}`} 
              />
              <span className="text-xs font-medium">{label}</span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
};

export default Navigation;
