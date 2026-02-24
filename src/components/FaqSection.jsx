import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const faqs = [
  {
    q: "What does balloon decoration entail?",
    a: "Balloon decoration includes designing arches, backdrops, table centerpieces, and themed balloon setups tailored to your event’s style."
  },
  {
    q: "Which types of events can benefit from balloon decoration?",
    a: "Balloon decoration enhances birthdays, anniversaries, baby showers, corporate events, grand openings, and more!"
  },
  {
    q: "Can I customize the colors and designs of balloons?",
    a: "Yes! We offer full customization of balloon colors, shapes, and themes to match your event perfectly."
  },
  {
    q: "How far in advance should I book decoration services?",
    a: "We recommend booking at least 1 to 2 weeks in advance to ensure availability and custom preparation."
  },
  {
    q: "Are balloon decorations suitable for outdoor events?",
    a: "Absolutely! We use durable materials and secure setups to ensure balloon decorations last during outdoor events."
  }
];

export default function FaqSection() {
  const [openIndex, setOpenIndex] = useState(null);

  const toggle = (i) => {
    setOpenIndex(openIndex === i ? null : i);
  };

  return (
    <section className="w-full bg-pink-50 py-16 px-4 lg:px-20">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-10 items-center">

        {/* LEFT IMAGE */}
        <div className="flex justify-center">
          <img
            src="/home-img/faq.jpg" // replace with your image
            alt="FAQ Illustration"
            className="w-full max-w-lg drop-shadow-xl"
          />
        </div>

        {/* RIGHT FAQ */}
        <div>
          <h2 className="text-3xl md:text-4xl font-extrabold text-pink-600 mb-6">
            Frequently Asked Questions
          </h2>

          <div className="space-y-4">
            {faqs.map((item, index) => (
              <div key={index} className="bg-white shadow-md rounded-xl p-4">
                <button
                  onClick={() => toggle(index)}
                  className="w-full flex justify-between items-center text-left"
                >
                  <span className="text-lg font-semibold">{item.q}</span>
                  <span className="text-2xl font-bold text-pink-500">
                    {openIndex === index ? "−" : "+"}
                  </span>
                </button>

                <AnimatePresence>
                  {openIndex === index && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3 }}
                      className="overflow-hidden"
                    >
                      <p className="mt-3 text-gray-600">{item.a}</p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}
