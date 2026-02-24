// MapSection.jsx
import React from "react";

const placeQuery = encodeURIComponent(
  "Al Arbi Residency, 17, 3rd E-F Cross Rd, St Thomas Town, Ramaiah Layout, Kacharakanahalli, Bengaluru, Karnataka 560084"
);

export default function MapSection() {
  const embedUrl = `https://www.google.com/maps?q=${placeQuery}&output=embed`;
  const mapsUrl = `https://www.google.com/maps/search/?api=1&query=${placeQuery}`;

  return (
    <section className="w-full bg-gray-50 py-12 px-4 lg:px-20">
      <div className="max-w-7xl mx-auto">
        {/* Heading */}
        <header className="mb-6">
          <h2 className="text-3xl md:text-4xl font-extrabold text-pink-600">
            Visit Our Location
          </h2>
          <p className="text-sm md:text-base text-gray-600 mt-2">
            We are located at the heart of the city. Drop by or contact us through the map below.
          </p>
        </header>

        {/* Map container */}
        <div className="relative w-full rounded-lg overflow-hidden shadow-lg" style={{ minHeight: 540 }}>
          {/* Info card (top-left) */}
          <div className="absolute top-6 left-6 z-20 w-80 md:w-96 bg-white rounded-md shadow-md p-4">
            <h3 className="font-semibold text-gray-800">Al Arbi Residency</h3>
            <p className="text-sm text-gray-600 mt-2 leading-relaxed">
              Al Arbi Residency, 17, 3rd E-F Cross Rd, St Thomas Town, Ramaiah Layout, Kacharakanahalli, Bengaluru, Karnataka 560084
            </p>
            <div className="mt-3 flex items-center justify-between">
              <a
                href={mapsUrl}
                target="_blank"
                rel="noreferrer"
                className="text-sm font-medium text-blue-600 hover:underline"
              >
                View larger map
              </a>
              <a
                href={mapsUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 px-3 py-1.5 border border-gray-200 rounded-md text-sm hover:bg-gray-50"
                aria-label="Directions"
              >
                <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 11l3 3L22 4" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 12v7a2 2 0 01-2 2H5a2 2 0 01-2-2V7a2 2 0 012-2h7" />
                </svg>
                Directions
              </a>
            </div>
          </div>

          {/* Iframe (map) */}
          <iframe
            title="Al Arbi Residency - map"
            src={embedUrl}
            allowFullScreen
            loading="lazy"
            className="w-full h-[540px] md:h-[620px] border-0"
            style={{ filter: "grayscale(0.02) contrast(0.98)" }}
          />
        </div>
      </div>
    </section>
  );
}
