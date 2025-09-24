import React, { useState } from 'react';
import { ShoppingCart, Plus, DollarSign, Package } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Badge } from '@/components/ui/badge';

const Marketplace = () => {
  const [activeTab, setActiveTab] = useState('browse');

  const listings = [
    {
      id: 1,
      title: 'Plastic Bottles (50 units)',
      price: 250,
      category: 'Plastic',
      seller: 'EcoRecycler',
      image: '/placeholder.svg',
      condition: 'Clean',
      weight: '2.5kg'
    },
    {
      id: 2,
      title: 'Cardboard Boxes (Bundle)',
      price: 180,
      category: 'Paper',
      seller: 'GreenDealer',
      image: '/placeholder.svg',
      condition: 'Good',
      weight: '5kg'
    },
    {
      id: 3,
      title: 'Aluminum Cans (30 pieces)',
      price: 150,
      category: 'Metal',
      seller: 'MetalMart',
      image: '/placeholder.svg',
      condition: 'Excellent',
      weight: '1.2kg'
    },
    {
      id: 4,
      title: 'Old Smartphone (Working)',
      price: 3500,
      category: 'E-Waste',
      seller: 'TechRecycle',
      image: '/placeholder.svg',
      condition: 'Functional',
      weight: '0.2kg'
    }
  ];

  const myListings = [
    {
      id: 1,
      title: 'Glass Bottles (20 units)',
      price: 120,
      category: 'Glass',
      status: 'Active',
      views: 23,
      inquiries: 5
    },
    {
      id: 2,
      title: 'Paper Waste (10kg)',
      price: 200,
      category: 'Paper',
      status: 'Sold',
      views: 45,
      inquiries: 12
    }
  ];

  const getCategoryColor = (category: string) => {
    switch (category) {
      case 'Plastic': return 'bg-blue-500';
      case 'Paper': return 'bg-green-500';
      case 'Metal': return 'bg-gray-500';
      case 'Glass': return 'bg-cyan-500';
      case 'E-Waste': return 'bg-orange-500';
      default: return 'bg-gray-500';
    }
  };

  return (
    <div className="min-h-screen p-4 pb-20">
      <div className="max-w-md mx-auto space-y-6">
        <div className="text-center space-y-2">
          <h1 className="text-3xl font-bold text-foreground">Waste Marketplace</h1>
          <p className="text-muted-foreground">Buy and sell recyclable materials</p>
        </div>

        <Tabs value={activeTab} onValueChange={setActiveTab}>
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="browse">Browse</TabsTrigger>
            <TabsTrigger value="sell">Sell</TabsTrigger>
            <TabsTrigger value="my-items">My Items</TabsTrigger>
          </TabsList>

          <TabsContent value="browse" className="space-y-4">
            <div className="flex justify-between items-center">
              <h2 className="text-lg font-semibold">Available Items</h2>
              <Badge variant="secondary">{listings.length} items</Badge>
            </div>

            <div className="space-y-4">
              {listings.map((item) => (
                <Card key={item.id} className="glass-card">
                  <CardContent className="p-4">
                    <div className="flex gap-4">
                      <div className="w-20 h-20 bg-muted rounded-lg flex items-center justify-center">
                        <Package className="w-8 h-8 text-muted-foreground" />
                      </div>
                      <div className="flex-1 space-y-2">
                        <div className="flex justify-between items-start">
                          <h3 className="font-semibold text-sm">{item.title}</h3>
                          <div className="text-right">
                            <p className="font-bold text-primary">₹{item.price}</p>
                            <p className="text-xs text-muted-foreground">{item.weight}</p>
                          </div>
                        </div>
                        <div className="flex items-center gap-2">
                          <Badge 
                            variant="secondary" 
                            className={`text-white ${getCategoryColor(item.category)}`}
                          >
                            {item.category}
                          </Badge>
                          <Badge variant="outline">{item.condition}</Badge>
                        </div>
                        <p className="text-xs text-muted-foreground">Seller: {item.seller}</p>
                        <Button size="sm" className="w-full bg-primary hover:bg-primary/90">
                          <ShoppingCart className="w-3 h-3 mr-1" />
                          Buy Now
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="sell" className="space-y-4">
            <Card className="glass-card">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Plus className="w-5 h-5" />
                  List New Item
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <Button variant="outline" className="h-20 flex-col">
                    <Package className="w-6 h-6 mb-2" />
                    <span className="text-sm">Take Photo</span>
                  </Button>
                  <Button variant="outline" className="h-20 flex-col">
                    <DollarSign className="w-6 h-6 mb-2" />
                    <span className="text-sm">Set Price</span>
                  </Button>
                </div>
                <Button className="w-full bg-primary hover:bg-primary/90">
                  Create Listing
                </Button>
              </CardContent>
            </Card>

            <div className="space-y-3">
              <h3 className="font-semibold">Quick Categories</h3>
              <div className="grid grid-cols-2 gap-3">
                {['Plastic', 'Paper', 'Metal', 'Glass', 'E-Waste', 'Organic'].map((category) => (
                  <Card key={category} className="glass-card cursor-pointer hover:bg-muted/50 transition-colors">
                    <CardContent className="p-4 text-center">
                      <div className={`w-8 h-8 rounded-full ${getCategoryColor(category)} mx-auto mb-2`}></div>
                      <p className="text-sm font-medium">{category}</p>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>
          </TabsContent>

          <TabsContent value="my-items" className="space-y-4">
            <div className="flex justify-between items-center">
              <h2 className="text-lg font-semibold">My Listings</h2>
              <Badge variant="secondary">{myListings.length} items</Badge>
            </div>

            <div className="space-y-4">
              {myListings.map((item) => (
                <Card key={item.id} className="glass-card">
                  <CardContent className="p-4">
                    <div className="space-y-3">
                      <div className="flex justify-between items-start">
                        <h3 className="font-semibold">{item.title}</h3>
                        <Badge 
                          variant={item.status === 'Active' ? 'default' : 'secondary'}
                        >
                          {item.status}
                        </Badge>
                      </div>
                      <div className="flex justify-between items-center text-sm">
                        <span className="font-bold text-primary">₹{item.price}</span>
                        <Badge 
                          variant="secondary" 
                          className={`text-white ${getCategoryColor(item.category)}`}
                        >
                          {item.category}
                        </Badge>
                      </div>
                      <div className="grid grid-cols-2 gap-4 text-sm text-muted-foreground">
                        <div>Views: {item.views}</div>
                        <div>Inquiries: {item.inquiries}</div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
};

export default Marketplace;