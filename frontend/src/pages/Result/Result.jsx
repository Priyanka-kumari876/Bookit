import React from "react";
import { Link } from "react-router-dom";

export default function Result() {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-[#f5f7fb] text-center px-4">
      <div className="bg-white shadow-card rounded-lg p-6 max-w-md w-full">
        <h2 className="text-2xl font-bold text-[#111827] mb-2">
          Booking Confirmed 🎉
        </h2>
        <p className="text-gray-600 mb-6">
          Your booking has been successfully placed. You’ll receive an email confirmation shortly.
        </p>
        <Link
          to="/"
          className="inline-block px-4 py-2 bg-primary text-white rounded-md font-medium hover:bg-blue-700 transition"
        >
          Back to Home
        </Link>
      </div>
    </div>
  );
}
