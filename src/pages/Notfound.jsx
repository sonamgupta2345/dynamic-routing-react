import React from "react";
import { Link } from "react-router-dom";

export default function NotFound() {
  return (
    <section className="min-h-screen flex items-center justify-center bg-gray-900 text-white px-4">
      <div className="text-center">
        
        {/* 404 Number */}
        <h1 className="text-7xl md:text-9xl font-extrabold text-yellow-400">
          404
        </h1>

        {/* Message */}
        <h2 className="text-2xl md:text-3xl font-semibold mt-6">
          Oops! Page Not Found
        </h2>

        <p className="text-gray-400 mt-4 max-w-md mx-auto">
          The page you are looking for might have been removed, 
          had its name changed, or is temporarily unavailable.
        </p>

        {/* Button */}
        <Link
          to="/"
          className="inline-block mt-8 bg-yellow-400 text-black px-6 py-3 rounded-lg font-semibold hover:bg-yellow-500 transition duration-300"
        >
          Go Back Home
        </Link>

      </div>
    </section>
  );
}