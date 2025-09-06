"use client";
import React, { useEffect, useState } from "react";
import axios from "axios";

interface User {
  name: string;
  email: string;
}

const EditProfile: React.FC = () => {
  const [user, setUser] = useState<User>({ name: "", email: "" });
  const [message, setMessage] = useState("");

  useEffect(() => {
    axios.get<User>("http://localhost:3000/customer/profile", { withCredentials: true })
      .then(res => setUser(res.data));
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await axios.put("http://localhost:3000/customer/profile", user, { withCredentials: true });
      setMessage("Profile updated!");
    } catch {
      setMessage("Update failed");
    }
  };

  return (
    <div className="max-w-md mx-auto mt-10 p-6 bg-base-200 rounded-lg shadow">
      <h2 className="text-2xl font-bold mb-4">Edit Profile</h2>
      {message && <div className="mb-2">{message}</div>}
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          className="input input-bordered w-full mb-2"
          value={user.name}
          onChange={e => setUser({ ...user, name: e.target.value })}
          required
        />
        <input
          type="email"
          className="input input-bordered w-full mb-4"
          value={user.email}
          onChange={e => setUser({ ...user, email: e.target.value })}
          required
        />
        <button className="btn btn-primary w-full" type="submit">Update</button>
      </form>
    </div>
  );
};

export default EditProfile;