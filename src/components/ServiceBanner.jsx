import React from "react";

export default function ServiceBanner({ title, subtitle, img }) {
  return (
    <section
      className="relative w-full py-40 px-4 text-white bg-cover bg-center"
      style={{
        backgroundImage: `url(${img})`,
      }}
    >
      {/* Dark Overlay */}
      <div className="absolute inset-0 bg-black/80"></div>

      <div className="relative max-w-6xl mx-auto text-center">
        {/* Title */}
        <h2 className="text-3xl md:text-5xl font-bold mb-4 text-pink-400">
          {title}
        </h2>

        {/* Subtitle */}
        <p className="text-lg md:text-xl text-gray-200 max-w-3xl mx-auto">
          {subtitle}
        </p>
      </div>
    </section>
  );
}