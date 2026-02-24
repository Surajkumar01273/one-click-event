import React from "react";

const tags = [
  "Balloon decoration in Bangalore",
  "Birthday decoration in Bangalore",
  "Balloon decoration near me",
  "Birthday decoration near me",
  "Balloon decoration at home Bangalore",
  "Birthday decoration at home Bangalore",
  "Anniversary decoration in Bangalore",
  "Candle light dinner setup Bangalore",
  "Surprise party decoration Bangalore",
  "Wedding decoration in Bangalore",
  "House party decoration Bangalore",
  "Event decorators in Bangalore",
  "Koramangala",
  "Indiranagar",
  "Whitefield",
  "HSR Layout",
  "Electronic City",
  "JP Nagar",
  "MG Road",
  "Rajajinagar",
];

export default function SearchTag() {
  return (
    <div className="px-4 py-6 max-w-6xl mx-auto">
      <h2 className="text-2xl font-semibold mb-4">Search Tags:</h2>

      <div className="flex flex-wrap gap-3">
        {tags.map((tag, index) => (
          <span
            key={index}
            className="bg-purple-500 text-white px-4 py-2 rounded-full text-sm md:text-base whitespace-nowrap cursor-pointer hover:bg-pink-600 transition"
          >
            {tag}
          </span>
        ))}
      </div>
    </div>
  );
}
