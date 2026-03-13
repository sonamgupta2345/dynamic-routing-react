import React from "react";
import { Link } from "react-router-dom";

export default function ProductCard({ id, image, title, price, rating, discount }) {
  return (
   <div className="w-72 bg-white rounded-2xl shadow-md hover:shadow-xl transition duration-300 overflow-hidden">
      
      <div className="relative">
        <Link to={`/dynamicpage/${id}`}>
         <img
  src={image}
  alt={title}
  className="w-full h-60 object-cover hover:scale-105 transition duration-300"
/>
        </Link>

        {discount && (
          <span className="absolute top-3 left-3 bg-red-500 text-white text-xs font-semibold px-3 py-1 rounded-full">
            {discount}% OFF
          </span>
        )}
      </div>

      <div className="p-5 flex flex-col">
        <h2 className="text-lg font-semibold text-gray-800 mb-2">
          {title}
        </h2>

        <div className="flex items-center justify-between mb-4">
          <span className="text-xl font-bold text-green-600">
            ₹{price}
          </span>
          <span className="text-sm text-gray-400">
            ⭐ {rating}
          </span>
        </div>

        <button className="w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 transition duration-300">
          Add to Cart
        </button>
      </div>
    </div>
  );
}