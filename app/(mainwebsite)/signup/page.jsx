"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";

export default function Signup() {
  const router = useRouter();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSignup = (e) => {
    e.preventDefault();
    console.log("Signing up:", { name, email, password });
    router.push("/login");
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 px-4">
      <form
        onSubmit={handleSignup}
        className="w-full max-w-md bg-white p-8 rounded-xl shadow-md border border-gray-100"
      >
        <h2 className="text-3xl font-bold text-center text-gray-800 mb-1">
          Create Account
        </h2>
        <p className="text-center text-gray-500 text-sm mb-6">
          Please fill in the details to continue
        </p>

        {/* Name */}
        <div className="mb-4">
          <label className="block text-sm font-medium text-gray-600 mb-1">
            Full Name
          </label>
          <input
            type="text"
            placeholder="Utkarsh Mishra"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="w-full border border-gray-300 focus:border-green-600 focus:ring-1 focus:ring-green-200 outline-none p-2.5 rounded-lg transition"
            required
          />
        </div>

        {/* Email */}
        <div className="mb-4">
          <label className="block text-sm font-medium text-gray-600 mb-1">
            Email Address
          </label>
          <input
            type="email"
            placeholder="example@email.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full border border-gray-300 focus:border-green-600 focus:ring-1 focus:ring-green-200 outline-none p-2.5 rounded-lg transition"
            required
          />
        </div>

        {/* Password */}
        <div className="mb-2">
          <label className="block text-sm font-medium text-gray-600 mb-1">
            Password
          </label>
          <input
            type="password"
            placeholder="••••••••"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="w-full border border-gray-300 focus:border-green-600 focus:ring-1 focus:ring-green-200 outline-none p-2.5 rounded-lg transition"
            required
          />
        </div>

        <button
          type="submit"
          className="w-full mt-5 bg-green-600 hover:bg-green-700 text-white font-semibold p-2.5 rounded-lg shadow-sm hover:shadow-md transition"
        >
          Sign Up
        </button>

        <p className="text-sm text-center text-gray-600 mt-6">
          Already have an account?{" "}
          <Link href="/login" className="text-green-600 font-medium hover:underline">
            login
          </Link>
        </p>
      </form>
    </div>
  );
}
