import React from "react";
import { Link } from "react-router-dom";

const Moment = () => {
  return (
    <section className="w-full bg-purple-500 py-8 md:py-16 px-4 text-center flex items-center justify-center">
      <div className="max-w-4xl mx-auto">
        {/* Heading */}
        <h1 className="text-3xl md:text-5xl font-extrabold text-white leading-snug">
          Celebrate Every Moment with Style 🎉
        </h1>

        {/* Subtitle */}
        <p className="text-white text-sm md:text-lg mt-4">
          One Click Decoration – Bringing your dream events to life with
          creativity, elegance & love.
        </p>

        {/* Button */}
       <Link to='/get-quote'>
        <button className="mt-8 bg-white text-pink-600 font-semibold px-8 py-3 rounded-xl shadow-md hover:scale-105 transition">
          Book Your Event Now
        </button>
       </Link>
      </div>
    </section>
  );
};

export default Moment;
