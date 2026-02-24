import React from "react";
import { FaWhatsapp } from "react-icons/fa";

export default function ContactBanner() {
  return (
    <section className="w-full bg-[#b66c75] py-16 px-4">
      <div className="max-w-4xl mx-auto text-center text-white">

        {/* Heading */}
        <h2 className="text-3xl md:text-4xl font-bold mb-4">
          Let’s Make Your Event Memorable
        </h2>

        {/* Subtext */}
        <p className="text-base md:text-lg mb-8 opacity-90">
            Reach out today and let our team turn your vision into a beautiful celebration.
        </p>

        {/* WhatsApp Button */}
        <a
          href="https://wa.me/918890586054?text=I%20am%20interested%20in%20your%20service"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 bg-white text-gray-700 px-6 py-3 rounded-full font-semibold shadow-md hover:shadow-lg transition-all duration-300"
        >
          <FaWhatsapp className="text-green-500 text-xl" />
          Contact Us on WhatsApp
        </a>
      </div>
    </section>
  );
}
