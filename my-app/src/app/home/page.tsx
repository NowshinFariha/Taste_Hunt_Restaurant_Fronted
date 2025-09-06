"use client";
import React from "react";
import { useRouter } from "next/navigation";

export default function Home() {
  const router = useRouter();
  return (
    <div className="min-h-screen flex flex-col justify-center items-center bg-gradient-to-br from-yellow-700 via-yellow-200 to-red-200">
      <div className="card w-full max-w-md bg-white shadow-xl p-8 border-2 border-white">
        <div className="flex flex-col items-center">
          <h1 className="text-4xl font-extrabold mb-2 text-yellow-700 drop-shadow">Taste Hunt</h1>
          <p className="text-lg mb-6 text-yellow-900">Welcome to Restaurant Taste Hunt</p>
          <div className="avatar mb-4">
            <div className="w-24 h-24 flex items-center justify-center rounded-full ring ring-yellow-400 ring-offset-white ring-offset-2 bg-yellow-50">
              {/* Restaurant Icon */}
              <svg width="60" height="60" viewBox="0 0 24 24" fill="none">
                <circle cx="12" cy="12" r="10" fill="#fde68a" stroke="#f59e42" strokeWidth="2"/>
                <rect x="6.5" y="7" width="2" height="8" rx="1" fill="#f59e42"/>
                <rect x="15.5" y="7" width="2" height="8" rx="1" fill="#f59e42"/>
                <rect x="11" y="10" width="2" height="5" rx="1" fill="#f59e42"/>
                <circle cx="12" cy="9" r="2" fill="#fff7ed" stroke="#f59e42" strokeWidth="1"/>
              </svg>
            </div>
          </div>
          <div className="flex gap-4 w-full">
            <button
              className="btn bg-yellow-600 text-white border-white hover:bg-yellow-700 flex-1"
              onClick={() => router.push("/Landingpage")}
            >
              Login
            </button>
            <button
              className="btn bg-red-200 text-yellow-900 border-white hover:bg-red-300 flex-1"
              onClick={() => router.push("/auth/register")}
            >
              Register
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}