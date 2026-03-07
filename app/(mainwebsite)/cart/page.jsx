"use client";
import Image from "next/image";
import Link from "next/link";

export default function CartPage() {
  return (
    <div className="min-h-screen bg-gray-100 py-10 px-4">
      <h1 className="text-3xl font-extrabold mb-8 text-center text-gray-800">
        Your Shopping Cart
      </h1>

      <div className="max-w-4xl mx-auto bg-white shadow-lg rounded-3xl p-6">

        {/* Items */}
        <div className="space-y-5">

          <div className="flex gap-4 items-center border border-gray-200 rounded-xl p-4 hover:shadow-md transition">
            <Image src="/oppo1.png" width={80} height={80} alt="product" className="rounded-lg" />
            <div className="flex-1">
              <p className="font-semibold text-lg text-gray-900">Oppo Phone</p>
              <p className="text-gray-500 mt-1">₹14,999</p>
            </div>
          </div>

          <div className="flex gap-4 items-center border border-gray-200 rounded-xl p-4 hover:shadow-md transition">
            <Image src="/vivo.png" width={80} height={80} alt="product" className="rounded-lg" />
            <div className="flex-1">
              <p className="font-semibold text-lg text-gray-900">Vivo Phone</p>
              <p className="text-gray-500 mt-1">₹15,499</p>
            </div>
          </div>

          <div className="flex gap-4 items-center border border-gray-200 rounded-xl p-4 hover:shadow-md transition">
            <Image src="/samsung.png" width={80} height={80} alt="product" className="rounded-lg" />
            <div className="flex-1">
              <p className="font-semibold text-lg text-gray-900">Samsung Phone</p>
              <p className="text-gray-500 mt-1">₹32,499</p>
            </div>
          </div>

        </div>

        {/* Total */}
        <div className="border-t border-gray-200 mt-8 pt-5 flex justify-between text-2xl font-bold text-gray-800">
          <span>Total</span>
          <span>₹62,997</span>
        </div>

        {/* Checkout */}
        <Link
          href="/checkout"
          className="block w-full mt-6 bg-green-600 text-white py-3 rounded-2xl font-semibold text-center hover:bg-green-700 transition duration-300"
        >
          Proceed to Checkout
        </Link>
      </div>
    </div>
  );
}
