import React, { useState, useEffect } from "react";

export default function Hero() {
  const images = [
    "/nav-logo/banner1.jpg",
    "/nav-logo/haldi.jpg",
    "/nav-logo/baby.jpg",
  ];

  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrent((prev) => (prev + 1) % images.length);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section className="relative w-full md:px-20">
      <div className="relative w-full h-[36vh] md:h-[78vh] overflow-hidden mdrounded-lg">

        {/* SLIDE IMAGES */}
        {images.map((img, index) => (
          <img
            key={index}
            src={img}
            alt="Hero Slide"
            className={`absolute inset-0 w-full h-full object-center transition-opacity duration-700
            ${index === current ? "opacity-100" : "opacity-0"}`}
          />
        ))}

        {/* Overlay */}
        <div className="absolute inset-0 bg-black/40"></div>

      </div>
    </section>
  );
}
