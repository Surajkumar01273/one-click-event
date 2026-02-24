import React from "react";
import { motion } from "framer-motion";
import { Lightbulb, Users, Clock } from "lucide-react";

const features = [
  {
    icon: <Lightbulb size={40} />,
    title: "Creative Designs",
    desc: "Every theme is tailored with fresh concepts and elegant setups.",
  },
  {
    icon: <Users size={40} />,
    title: "Customer First",
    desc: "We listen, plan, and deliver what truly matters to you.",
  },
  {
    icon: <Clock size={40} />,
    title: "On-Time & Reliable",
    desc: "Punctuality and professionalism guaranteed — always.",
  },
];

export default function AboutChoose() {
  return (
    <section className="w-full bg-pink-50 py-16 px-4 lg:px-20">
      <div className="text-center mb-12">
        <h2 className="text-3xl md:text-4xl font-bold text-pink-600">
          Why Choose One Click Decoration?
        </h2>
      </div>

      <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
        {features.map((item, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: index * 0.2 }}
            className="bg-white rounded-3xl p-8 shadow-lg hover:shadow-2xl 
            hover:-translate-y-2 transition-all duration-300 border border-pink-100"
          >
            <div className="flex justify-center mb-4 text-pink-500">{item.icon}</div>

            <h3 className="text-xl font-semibold text-gray-800 text-center mb-2">
              {item.title}
            </h3>

            <p className="text-gray-600 text-center leading-relaxed">{item.desc}</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
