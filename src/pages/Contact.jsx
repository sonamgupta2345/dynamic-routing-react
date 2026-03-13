import React from "react";

export default function Contact() {
  return (
    <section className="bg-gray-100 py-16">
      <div className="max-w-6xl mx-auto px-4">
        
        {/* Heading */}
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-800">
            Contact Us
          </h2>
          <p className="text-gray-600 mt-3">
            Have any questions? We'd love to hear from you.
          </p>
        </div>

        {/* Contact Form */}
        <div className="bg-white shadow-lg rounded-2xl p-8 md:p-12">
          <form className="grid grid-cols-1 md:grid-cols-2 gap-6">
            
            {/* Name */}
            <div>
              <label className="block text-gray-700 mb-2">Full Name</label>
              <input
                type="text"
                placeholder="Enter your name"
                className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-yellow-400 outline-none"
              />
            </div>

            {/* Email */}
            <div>
              <label className="block text-gray-700 mb-2">Email Address</label>
              <input
                type="email"
                placeholder="Enter your email"
                className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-yellow-400 outline-none"
              />
            </div>

            {/* Subject */}
            <div className="md:col-span-2">
              <label className="block text-gray-700 mb-2">Subject</label>
              <input
                type="text"
                placeholder="Enter subject"
                className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-yellow-400 outline-none"
              />
            </div>

            {/* Message */}
            <div className="md:col-span-2">
              <label className="block text-gray-700 mb-2">Message</label>
              <textarea
                rows="5"
                placeholder="Write your message..."
                className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-yellow-400 outline-none"
              ></textarea>
            </div>

            {/* Button */}
            <div className="md:col-span-2 text-center">
              <button className="bg-yellow-400 px-8 py-3 rounded-lg text-black font-semibold hover:bg-yellow-500 transition duration-300">
                Send Message
              </button>
            </div>

          </form>
        </div>

      </div>
    </section>
  );
}