import React, { useState } from "react";
import { Camera, MapPin, Send } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/components/ui/use-toast";

const Reporting: React.FC = () => {
  const { toast } = useToast();
  const [photo, setPhoto] = useState<string | null>(null);
  const [location, setLocation] = useState<{ lat: number; lng: number } | null>(null);
  const [description, setDescription] = useState("");
  const [reportType, setReportType] = useState("overflow");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handlePhotoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => setPhoto(reader.result as string);
    reader.readAsDataURL(file);
  };

  const handleGetLocation = () => {
    if (!navigator.geolocation) {
      toast({
        title: "Geolocation not supported",
        description: "Your browser does not support location access.",
        variant: "destructive",
      });
      return;
    }

    navigator.geolocation.getCurrentPosition(
      (pos) => {
        setLocation({
          lat: pos.coords.latitude,
          lng: pos.coords.longitude,
        });
      },
      () => {
        toast({
          title: "Location Error",
          description: "Unable to fetch your location.",
          variant: "destructive",
        });
      }
    );
  };

  const handleSubmit = async () => {
    if (!photo || !location || !description) {
      toast({
        title: "Missing Information",
        description: "Please provide photo, location, and description.",
        variant: "destructive",
      });
      return;
    }

    setIsSubmitting(true);

    try {
      const response = await fetch("http://localhost:5000/complaints", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          id: `WM-${Date.now()}`,
          citizenName: "User", // replace with actual user name if available
          isAnonymous: false,
          description,
          location: `Lat:${location.lat.toFixed(6)}, Lng:${location.lng.toFixed(6)}`,
          status: "not-completed",
          reportType,
        }),
      });

      const data = await response.json();
      console.log("Complaint submitted:", data);

      toast({
        title: "Report Submitted",
        description: "Your report has been sent to municipal authorities.",
      });

      // Reset form
      setPhoto(null);
      setLocation(null);
      setDescription("");
      setReportType("overflow");
    } catch (error) {
      console.error(error);
      toast({
        title: "Submission Failed",
        description: "Could not send report to server.",
        variant: "destructive",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen p-4">
      <div className="max-w-md mx-auto space-y-6">
        <div className="text-center space-y-2">
          <h1 className="text-3xl font-bold">Report Waste Issue</h1>
          <p className="text-muted-foreground">Submit details about waste issues in your area</p>
        </div>

        <Card>
          <CardHeader>
            <CardTitle>Report Form</CardTitle>
            <CardDescription>Provide details and upload a photo</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {/* Photo Upload */}
            <div>
              <label className="block mb-2 font-medium">Upload Photo</label>
              <Input type="file" accept="image/*" onChange={handlePhotoUpload} />
              {photo && <img src={photo} alt="Preview" className="mt-2 rounded-lg w-full h-40 object-cover" />}
            </div>

            {/* Location */}
            <div>
              <label className="block mb-2 font-medium">Location</label>
              <Button variant="outline" onClick={handleGetLocation}>
                <MapPin className="w-4 h-4 mr-2" /> Get Location
              </Button>
              {location && (
                <p className="mt-2 text-sm text-muted-foreground">
                  Lat: {location.lat.toFixed(6)}, Lng: {location.lng.toFixed(6)}
                </p>
              )}
            </div>

            {/* Description */}
            <div>
              <label className="block mb-2 font-medium">Description</label>
              <Textarea
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="Describe the issue..."
              />
            </div>

            {/* Report Type */}
            <div>
              <label className="block mb-2 font-medium">Type of Issue</label>
              <select
                value={reportType}
                onChange={(e) => setReportType(e.target.value)}
                className="w-full border rounded-lg p-2"
              >
                <option value="overflow">Garbage Overflow</option>
                <option value="ewaste">E-Waste</option>
                <option value="other">Other</option>
              </select>
            </div>

            <Button onClick={handleSubmit} disabled={isSubmitting} className="w-full">
              <Send className="w-4 h-4 mr-2" /> {isSubmitting ? "Submitting..." : "Submit Report"}
            </Button>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default Reporting;
