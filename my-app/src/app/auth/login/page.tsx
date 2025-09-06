"use client";
import React, { useState } from "react";
import axios from "axios";
import { useRouter } from "next/navigation";


const Login: React.FC = () => {
  const router = useRouter();
 
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [success, setSuccess] = useState(false);
  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setSuccess(false);
    try {
      await axios.post("http://localhost:3000/auth/login", { email, password }, { withCredentials: true });
      setSuccess(true);
      setTimeout(() => {
        router.push("/");
      }, 1200);
    } catch {
      setError("incorrect password");
    }
  };

  return (
    <div className="min-h-screen flex flex-col justify-center items-center bg-gradient-to-br from-yellow-700 via-yellow-200 to-red-200">
      <div className="card w-full max-w-md bg-white shadow-xl p-8 border-2 border-white">
        <h2 className="text-3xl font-bold mb-6 text-yellow-700 text-center">Taste Hunt Login</h2>
        {success && (
          <div className="mb-4 text-green-600 text-center animate-pulse">Login successful! Go to home...</div>
        )}
        {error && <div className="mb-4 text-red-600 text-center">{error}</div>}
        <form onSubmit={handleLogin} className="flex flex-col gap-4">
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
            Login
          </button>
        </form>
        <div className="mt-4 text-center">
          <span className="text-yellow-900">New here?</span>{" "}
          <a href="/auth/register" className="text-red-500 hover:underline font-semibold">
            Register
          </a>
        </div>
      </div>
    </div>
  );
};

export default Login;