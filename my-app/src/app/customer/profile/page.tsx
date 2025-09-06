"use client";
import React, { useEffect, useState } from "react";
import axios from "axios";

interface User {
  name: string;
  email: string;
}

const Profile: React.FC = () => {
  const [user, setUser] = useState<User | null>(null);

  useEffect(() => {
    axios.get<User>("http://localhost:3000/customer/profile", { withCredentials: true })
      .then(res => setUser(res.data))
      .catch(() => setUser(null));
  }, []);

  if (!user) return <div className="text-center mt-10">Loading...</div>;

  return (
    <div className="max-w-md mx-auto mt-10 p-6 bg-base-200 rounded-lg shadow">
      <h2 className="text-2xl font-bold mb-4">Customer Profile</h2>
      <div className="space-y-2">
        <div><span className="font-semibold">Name:</span> {user.name}</div>
        <div><span className="font-semibold">Email:</span> {user.email}</div>
      </div>
    </div>
  );
};

export default Profile;