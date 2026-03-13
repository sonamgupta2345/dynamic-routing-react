import React from "react";

export default function Hero({
  title,
  subtitle,
  buttonText,
  bgImage,
}) {
  return (
    <section
      className="relative h-[60vh] flex items-center justify-center text-center text-white"
      style={{
        backgroundImage: `url(${bgImage})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      {/* Overlay */}
      <div className="absolute inset-0 bg-black/60"></div>

      {/* Content */}
      <div className="relative z-10 max-w-3xl px-6">
        <h1 className="text-4xl md:text-5xl font-bold mb-4">
          {title}
        </h1>

        {subtitle && (
          <p className="text-lg md:text-xl mb-6">
            {subtitle}
          </p>
        )}

        {buttonText && (
          <button className="bg-blue-600 px-6 py-3 rounded-lg font-semibold hover:bg-blue-700 transition">
            {buttonText}
          </button>
        )}
      </div>
    </section>
  );
}