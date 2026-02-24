import React from "react";
import { motion } from "framer-motion";

const images = [
  "/birthday/dino-theme.webp",
  "/baby/baby2.jpg",
  "/anniversary/anniversary2.webp",
  "/birthday/roof-theme.jpg",
  "/anniversary/anniversary3.jpg",
  "/birthday/car.jpeg",
  "/baby/baby3.jpg",
  "/anniversary/anniversary4.jpg",
  "/birthday/room.jpg",
  "/baby/baby5.jpg",
  "/anniversary/anniversary5.jpg",
  "/baby/baby4.jpeg",
];

export default function Gallerys() {
  return (
    <section className="w-full bg-pink-50 py-16 px-4 md:px-10 lg:px-20">
      <h2 className="text-center text-3xl md:text-5xl font-bold text-pink-600 mb-12">
        Our Event Gallery
      </h2>

      {/* Gallery Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
        {images.map((img, index) => (
          <motion.div
            key={index}
            whileHover={{
              transition: { duration: 1 },
            }}
            className="rounded-2xl overflow-hidden shadow-xl transition-all duration-700 hover:scale-110 hover:shadow-2xl bg-white"
          >
            <img
              src={img}
              alt="Event"
              className="w-full h-110 object-cover rounded-2xl"
            />
          </motion.div>
        ))}
      </div>
    </section>
  );
}
