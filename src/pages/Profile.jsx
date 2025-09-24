import React, { useEffect, useState } from "react";
import { User, Gift, Star } from "lucide-react"; // optional icons

const Profile = () => {
  const [user, setUser] = useState({
    name: "John Doe",
    email: "john@example.com",
    points: 120,
    rewards: "2 vouchers",
  });

  useEffect(() => {
    const storedUser = localStorage.getItem("user") || sessionStorage.getItem("user");
    if (storedUser) {
      const parsedUser = JSON.parse(storedUser);
      setUser((prev) => ({
        ...prev,
        name: parsedUser.name,
        email: parsedUser.email,
      }));
    }
  }, []);

  return (
    <div className="p-6 flex justify-center">
      <div className="w-full max-w-md bg-gradient-to-r from-green-100 to-green-50 rounded-xl shadow-lg p-6 space-y-6 relative">
        {/* Avatar */}
        <div className="absolute -top-12 left-1/2 transform -translate-x-1/2">
          <div className="w-24 h-24 bg-green-500 text-white rounded-full flex items-center justify-center text-4xl shadow-lg">
            {user.name.charAt(0).toUpperCase()}
          </div>
        </div>

        <h1 className="text-2xl font-bold text-center mt-16 mb-2">My Profile</h1>
        <p className="text-center text-gray-600">Welcome, {user.name}!</p>

        <div className="bg-white rounded-lg shadow p-4 space-y-4">
          <div className="flex items-center gap-3">
            <User className="w-5 h-5 text-green-500" />
            <p><strong>Name:</strong> {user.name}</p>
          </div>

          <div className="flex items-center gap-3">
            <User className="w-5 h-5 text-blue-500" />
            <p><strong>Email:</strong> {user.email}</p>
          </div>

          <div className="flex items-center gap-3">
            <Star className="w-5 h-5 text-yellow-500" />
            <p><strong>Points:</strong> {user.points}</p>
          </div>

          <div className="flex items-center gap-3">
            <Gift className="w-5 h-5 text-pink-500" />
            <p><strong>Rewards:</strong> {user.rewards}</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Profile;
