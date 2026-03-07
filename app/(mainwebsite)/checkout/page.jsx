"use client";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";

export default function MiniCheckout() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    address: "",
    city: "",
    zip: "",
    country: "",
  });

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  // Mini-cart items
  const cartItems = [
    { id: 1, name: "Oppo Phone", price: 14999, img: "/oppo1.png", qty: 1 },
    { id: 2, name: "Vivo Phone", price: 15499, img: "/vivo.png", qty: 1 },
    { id: 3, name: "Samsung Phone", price: 32499, img: "/samsung.png", qty: 1 },
  ];

  const totalPrice = cartItems.reduce((sum, item) => sum + item.price * item.qty, 0);

  return (
    <div className="min-h-screen bg-gray-100 py-8 px-4">
      <h1 className="text-3xl font-bold mb-6 text-center text-gray-800">
        Mini Checkout
      </h1>

      <div className="max-w-3xl mx-auto bg-white shadow-md rounded-2xl p-6">

        {/* Billing & Shipping */}
        <h2 className="text-xl font-semibold mb-4 text-gray-800">Billing & Shipping</h2>
        <div className="space-y-3">
          <input
            type="text"
            name="name"
            placeholder="Full Name"
            value={form.name}
            onChange={handleChange}
            className="w-full p-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-green-500"
          />
          <input
            type="email"
            name="email"
            placeholder="Email"
            value={form.email}
            onChange={handleChange}
            className="w-full p-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-green-500"
          />
          <input
            type="text"
            name="address"
            placeholder="Address"
            value={form.address}
            onChange={handleChange}
            className="w-full p-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-green-500"
          />
          <div className="flex gap-2">
            <input
              type="text"
              name="city"
              placeholder="City"
              value={form.city}
              onChange={handleChange}
              className="flex-1 p-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-green-500"
            />
            <input
              type="text"
              name="zip"
              placeholder="ZIP"
              value={form.zip}
              onChange={handleChange}
              className="w-1/2 p-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-green-500"
            />
          </div>
          <input
            type="text"
            name="country"
            placeholder="Country"
            value={form.country}
            onChange={handleChange}
            className="w-full p-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-green-500"
          />
        </div>

        {/* Order Summary */}
        <h2 className="text-xl font-semibold mt-6 mb-3 text-gray-800">Order Summary</h2>
        <div className="space-y-3">
          {cartItems.map((item) => (
            <div key={item.id} className="flex items-center justify-between border border-gray-200 rounded-xl p-3">
              <div className="flex items-center gap-3">
                <Image src={item.img} width={50} height={50} alt={item.name} className="rounded-lg" />
                <p className="text-gray-800 font-medium">{item.name}</p>
              </div>
              <p className="text-gray-600 font-semibold">₹{item.price}</p>
            </div>
          ))}
        </div>

        {/* Total & Checkout */}
        <div className="border-t border-gray-200 mt-4 pt-4 flex justify-between text-lg font-bold text-gray-800">
          <span>Total</span>
          <span>₹{totalPrice}</span>
        </div>

        <Link
          href="/payment"
          className="block w-full mt-5 bg-green-600 text-white py-3 rounded-2xl font-semibold text-center hover:bg-green-700 transition duration-300"
        >
          Place Order
        </Link>

      </div>
    </div>
  );
}
