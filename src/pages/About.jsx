import React from "react";

export default function About() {
  return (
    <div className="min-h-screen bg-gray-100">

      {/* Hero Section */}
      <div className="bg-blue-600 text-white py-20 text-center">
        <h1 className="text-4xl md:text-5xl font-bold mb-4">About Us</h1>
        <p className="max-w-2xl mx-auto text-lg">
          We are passionate about building modern and user-friendly web
          applications using the latest technologies.
        </p>
      </div>

      {/* Content Section */}
      <div className="max-w-6xl mx-auto px-6 py-16 grid md:grid-cols-2 gap-10 items-center">

        {/* Image */}
        <img
          src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f"
          alt="About"
          className="rounded-xl shadow-lg"
        />

        {/* Text Content */}
        <div>
          <h2 className="text-3xl font-bold mb-4 text-gray-800">
            Who We Are
          </h2>
          <p className="text-gray-600 mb-4">
            Our team specializes in React, Tailwind CSS, and modern UI/UX
            development. We focus on performance, scalability, and clean
            design.
          </p>
          <p className="text-gray-600 mb-6">
            We believe in continuous learning and innovation to deliver the
            best solutions to our clients.
          </p>

          <button className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition duration-300">
            Learn More
          </button>
        </div>
      </div>

      {/* Stats Section */}
      <div className="bg-white py-16">
        <div className="max-w-6xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-8 text-center">

          <div>
            <h3 className="text-3xl font-bold text-blue-600">50+</h3>
            <p className="text-gray-600">Projects</p>
          </div>

          <div>
            <h3 className="text-3xl font-bold text-blue-600">30+</h3>
            <p className="text-gray-600">Clients</p>
          </div>

          <div>
            <h3 className="text-3xl font-bold text-blue-600">5+</h3>
            <p className="text-gray-600">Years Experience</p>
          </div>

          <div>
            <h3 className="text-3xl font-bold text-blue-600">100%</h3>
            <p className="text-gray-600">Satisfaction</p>
          </div>

        </div>
      </div>

    </div>
  );
}