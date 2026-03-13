import React from "react";
import { useParams } from "react-router-dom";
import { useState, useEffect } from "react";
import axios from "axios";
import Loading from "../component/Loading";
export default function Dynamicpage() {
  const { id } = useParams();

  const [product, setProduct] = useState(null);

  function getproduct() {
    axios
      .get(`https://dummyjson.com/products/${id}`)
      .then((response) => {
        setProduct(response.data);
      })
      .catch((error) => {
        console.log(error);
        setProduct(null);
      });
  }

  useEffect(() => {
    getproduct();
  }, [id]); // id dependency added

  if (!product) {
  return <Loading />;
}
  return (
    <div className="max-w-6xl mx-auto p-6">
      <div className="grid md:grid-cols-2 gap-10 bg-white shadow-lg rounded-2xl p-6">
        
        {/* Product Image */}
        <div>
          <img
            src={product.thumbnail}
            alt={product.title}
            className="w-full h-96 object-cover rounded-xl"
          />
        </div>

        {/* Product Info */}
        <div>
          <h1 className="text-3xl font-bold mb-3">{product.title}</h1>
          <p className="text-gray-500 mb-2">Brand: {product.brand}</p>

          {/* Price Section */}
          <div className="flex items-center gap-3 mb-4">
            <span className="text-2xl font-semibold text-green-600">
              ${product.price}
            </span>

            <span className="text-sm bg-red-100 text-red-600 px-2 py-1 rounded">
              {product.discountPercentage}% OFF
            </span>
          </div>

          {/* Rating & Stock */}
          <div className="flex items-center gap-6 mb-4">
            <p>⭐ {product.rating}</p>
            <p className="text-sm text-gray-600">
              Stock: {product.stock}
            </p>
          </div>

          <p className="text-gray-700 mb-4">{product.description}</p>

          {/* Shipping & Warranty */}
          <div className="space-y-2 text-sm text-gray-600">
            <p>🚚 {product.shippingInformation}</p>
            <p>🛡 {product.warrantyInformation}</p>
            <p>↩ {product.returnPolicy}</p>
          </div>

          <button className="mt-6 bg-black text-white px-6 py-2 rounded-lg hover:bg-gray-800 transition">
            Add to Cart
          </button>
        </div>
      </div>

      {/* Reviews Section */}
      <div className="mt-10">
        <h2 className="text-2xl font-semibold mb-4">Customer Reviews</h2>

        <div className="space-y-4">
          {product?.reviews?.map((review, index) => (
            <div
              key={index}
              className="border rounded-lg p-4 shadow-sm bg-gray-50"
            >
              <div className="flex justify-between items-center mb-1">
                <h3 className="font-medium">{review.reviewerName}</h3>
                <span>⭐ {review.rating}</span>
              </div>
              <p className="text-gray-600 text-sm">{review.comment}</p>
              <p className="text-xs text-gray-400 mt-1">
                {new Date(review.date).toLocaleDateString()}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}