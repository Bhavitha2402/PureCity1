import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { 
  Camera, 
  AlertTriangle, 
  ShoppingCart, 
  Truck, 
  Gift, 
  MessageCircle, 
  User
} from 'lucide-react';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Card } from '@/components/ui/card';

const Navigation = () => {
  const location = useLocation();

  const navItems = [
    { path: '/segregation', label: 'Segregation', icon: Camera },
    { path: '/reporting', label: 'Report', icon: AlertTriangle },
    { path: '/marketplace', label: 'Marketplace', icon: ShoppingCart },
    { path: '/tracking', label: 'Tracking', icon: Truck },
    { path: '/rewards', label: 'Rewards', icon: Gift },
    { path: '/chatbot', label: 'Assistant', icon: MessageCircle }
  ];

  return (
    <div className="fixed bottom-0 left-0 right-0 bg-background/70 backdrop-blur-lg border-t border-muted shadow-lg z-50">
      {/* User Profile Section */}
      <Card className="flex items-center justify-between px-4 py-2 border-0 shadow-none">
        <div className="flex items-center gap-3">
          <Avatar>
            <AvatarImage src="https://i.pravatar.cc/150?img=12" alt="User Avatar" />
            <AvatarFallback><User className="w-4 h-4" /></AvatarFallback>
          </Avatar>
          <div>
            <p className="text-sm font-semibold text-foreground">John Doe</p>
            <p className="text-xs text-muted-foreground">💰 320 pts</p>
          </div>
        </div>
        <Link 
          to="/profile" 
          className="text-xs text-primary font-medium hover:underline"
        >
          View Profile
        </Link>
      </Card>

      {/* Navigation Links */}
      <div className="grid grid-cols-6">
        {navItems.map(({ path, label, icon: Icon }) => {
          const isActive = location.pathname === path;
          return (
            <Link
              key={path}
              to={path}
              className={`flex flex-col items-center justify-center py-2 text-xs font-medium transition-colors ${
                isActive ? 'text-primary' : 'text-muted-foreground hover:text-foreground'
              }`}
            >
              <Icon className={`w-5 h-5 mb-1 ${isActive ? 'stroke-2' : 'stroke-1'}`} />
              {label}
            </Link>
          );
        })}
      </div>
    </div>
  );
};

export default Navigation;
