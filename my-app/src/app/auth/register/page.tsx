"use client";
import React, { useState } from "react";
import axios from "axios";

const Register: React.FC = () => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setSuccess("");
    try {
      const res=await axios.post("http://localhost:3000/auth/signup", { name, email, password });
      console.log(res.data);
      setSuccess("Registration successful! Please login.");
      setName("");
      setEmail("");
      setPassword("");
    } catch {
      setError("Registration failed. Try again.");
    }
  };

  return (
    <div className="min-h-screen flex flex-col justify-center items-center bg-gradient-to-br from-yellow-700 via-yellow-200 to-red-200">
      <div className="card w-full max-w-md bg-white shadow-xl p-8 border-2 border-white">
        <h2 className="text-3xl font-bold mb-6 text-yellow-700 text-center">Register for Taste Hunt</h2>
        {error && <div className="mb-4 text-red-600 text-center">{error}</div>}
        {success && <div className="mb-4 text-green-600 text-center">{success}</div>}
        <form onSubmit={handleRegister} className="flex flex-col gap-4">
          <input
            type="text"
            placeholder="Name"
            className="input input-bordered w-full bg-yellow-50 focus:border-yellow-700"
            value={name}
            onChange={e => setName(e.target.value)}
            required
          />
          <input
            type="email"
            placeholder="Email"
            className="input input-bordered w-full bg-yellow-50 focus:border-yellow-700"
            value={email}
            onChange={e => setEmail(e.target.value)}
            required
          />
          <input
            type="password"
            placeholder="Password"
            className="input input-bordered w-full bg-yellow-50 focus:border-yellow-700"
            value={password}
            onChange={e => setPassword(e.target.value)}
            required
          />
          <button
            type="submit"
            className="btn bg-yellow-600 text-white border-white hover:bg-yellow-700 w-full"
          >
            Register
          </button>
        </form>
        <div className="mt-4 text-center">
          <span className="text-yellow-900">Already have an account?</span>{" "}
          <a href="/auth/login" className="text-red-500 hover:underline font-semibold">
            Login
          </a>
        </div>
      </div>
    </div>
  );
};

export default Register;