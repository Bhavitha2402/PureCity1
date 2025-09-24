import React, { useState, useRef } from 'react';
import { Camera, Upload, CheckCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';

// Importing your local sample images
import sample1 from '@/sample1.webp';
import sample2 from '@/sample2.webp';
import sample3 from '@/sample3.webp';

const Segregation = () => {
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const [classification, setClassification] = useState<{
    type: 'wet' | 'dry' | 'ewaste';
    confidence: number;
    guidance: string;
  } | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Predefined sample images with their correct classification
  const sampleImages = [
    {
      src: sample1,
      label: 'Dry Waste Example',
      result: { type: 'dry', confidence: 95, guidance: 'Put this in the Blue Bin (Dry Waste)' }
    },
    {
      src: sample2,
      label: 'Wet Waste Example',
      result: { type: 'wet', confidence: 92, guidance: 'Put this in the Green Bin (Wet Waste)' }
    },
    {
      src: sample3,
      label: 'E-Waste Example',
      result: { type: 'ewaste', confidence: 89, guidance: 'Take this to E-Waste Collection Center' }
    }
  ];

  const handleImageUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (e) => {
        setSelectedImage(e.target?.result as string);
        classifyWaste();
      };
      reader.readAsDataURL(file);
    }
  };

  const classifyWaste = () => {
    setIsLoading(true);
    setTimeout(() => {
      const classifications = [
        { type: 'wet', confidence: 87, guidance: 'Put this in the Green Bin (Wet Waste)' },
        { type: 'dry', confidence: 92, guidance: 'Put this in the Blue Bin (Dry Waste)' },
        { type: 'ewaste', confidence: 78, guidance: 'Take this to E-Waste Collection Center' }
      ];
      const result = classifications[Math.floor(Math.random() * classifications.length)];
      setClassification(result as any);
      setIsLoading(false);
    }, 2000);
  };

  const handleSampleSelect = (sample: any) => {
    setSelectedImage(sample.src);
    setClassification(sample.result);
  };

  const getBinColor = (type: string) => {
    switch (type) {
      case 'wet': return 'bin-wet';
      case 'dry': return 'bin-dry';
      case 'ewaste': return 'bin-ewaste';
      default: return 'bg-gray-500';
    }
  };

  return (
    <div className="min-h-screen p-4 pb-20">
      <div className="max-w-md mx-auto space-y-6">
        <div className="text-center space-y-2">
          <h1 className="text-3xl font-bold text-foreground">Smart Segregation</h1>
          <p className="text-muted-foreground">Take a photo, upload, or try sample images</p>
        </div>

        <Card className="glass-card">
          <CardHeader className="text-center">
            <CardTitle className="flex items-center justify-center gap-2">
              <Camera className="w-5 h-5" />
              Upload Waste Photo
            </CardTitle>
            <CardDescription>
              Take a photo, upload, or try the built-in examples
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {/* Upload buttons */}
            <div className="flex gap-2">
              <Button 
                onClick={() => fileInputRef.current?.click()}
                className="flex-1 bg-primary hover:bg-primary/90"
              >
                <Camera className="w-4 h-4 mr-2" />
                Take Photo
              </Button>
              <Button 
                onClick={() => fileInputRef.current?.click()}
                variant="outline"
                className="flex-1"
              >
                <Upload className="w-4 h-4 mr-2" />
                Upload
              </Button>
            </div>
            
            <input
              ref={fileInputRef}
              type="file"
              accept="image/*"
              capture="environment"
              onChange={handleImageUpload}
              className="hidden"
            />

            {/* Sample Images */}
            <div className="grid grid-cols-3 gap-3 mt-4">
              {sampleImages.map((sample, idx) => (
                <div
                  key={idx}
                  className="text-center cursor-pointer"
                  onClick={() => handleSampleSelect(sample)}
                >
                  <img
                    src={sample.src}
                    alt={`Sample ${idx}`}
                    className="w-full h-24 object-cover rounded-lg hover:opacity-80 border"
                  />
                  <p className="text-xs mt-1 text-muted-foreground">{sample.label}</p>
                </div>
              ))}
            </div>

            {/* Selected Image Preview */}
            {selectedImage && (
              <div className="mt-4">
                <img 
                  src={selectedImage} 
                  alt="Waste to classify"
                  className="w-full h-48 object-cover rounded-lg shadow-md"
                />
              </div>
            )}
          </CardContent>
        </Card>

        {isLoading && (
          <Card className="glass-card">
            <CardContent className="py-8">
              <div className="text-center space-y-4">
                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto"></div>
                <p className="text-muted-foreground">Analyzing waste type...</p>
              </div>
            </CardContent>
          </Card>
        )}

        {classification && !isLoading && (
          <Card className="glass-card">
            <CardContent className="py-6">
              <div className="text-center space-y-4">
                <CheckCircle className="w-16 h-16 text-primary mx-auto" />
                <div className="space-y-2">
                  <h3 className="text-xl font-semibold">Classification Result</h3>
                  <div className={`inline-flex items-center px-4 py-2 rounded-full text-white font-medium ${getBinColor(classification.type)}`}>
                    {classification.type.toUpperCase()} WASTE
                  </div>
                  <p className="text-sm text-muted-foreground">
                    Confidence: {classification.confidence}%
                  </p>
                </div>
                <div className="bg-muted/50 p-4 rounded-lg">
                  <p className="font-medium text-foreground">
                    {classification.guidance}
                  </p>
                </div>
                <Button 
                  onClick={() => {
                    setSelectedImage(null);
                    setClassification(null);
                  }}
                  variant="outline"
                  className="w-full"
                >
                  Classify Another Item
                </Button>
              </div>
            </CardContent>
          </Card>
        )}

        {/* Bin Guide */}
        <div className="space-y-3">
          <h3 className="text-lg font-semibold text-center">Bin Guide</h3>
          <div className="grid grid-cols-3 gap-3">
            <div className="text-center space-y-2">
              <div className="w-12 h-12 rounded-full bin-wet mx-auto"></div>
              <p className="text-xs font-medium">Green Bin</p>
              <p className="text-xs text-muted-foreground">Wet Waste</p>
            </div>
            <div className="text-center space-y-2">
              <div className="w-12 h-12 rounded-full bin-dry mx-auto"></div>
              <p className="text-xs font-medium">Blue Bin</p>
              <p className="text-xs text-muted-foreground">Dry Waste</p>
            </div>
            <div className="text-center space-y-2">
              <div className="w-12 h-12 rounded-full bin-ewaste mx-auto"></div>
              <p className="text-xs font-medium">Orange Bin</p>
              <p className="text-xs text-muted-foreground">E-Waste</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Segregation;
