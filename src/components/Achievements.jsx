import React from "react";
import { FaCalendarCheck, FaSmile, FaAward, FaUsers } from "react-icons/fa";

const achievements = [
  {
    icon: <FaCalendarCheck size={40} className="text-pink-500" />,
    title: "2500+ Events Completed",
    desc: "Successfully executed across weddings, parties, and corporate occasions.",
  },
  {
    icon: <FaSmile size={40} className="text-pink-500" />,
    title: "2350 Happy Clients",
    desc: "Our client-first approach ensures smiles every time.",
  },
  {
    icon: <FaAward size={40} className="text-pink-500" />,
    title: "Quality Product",
    desc: "Recognized for creativity and dedication in the local events space.",
  },
  {
    icon: <FaUsers size={40} className="text-pink-500" />,
    title: "Team of 50+ Experts",
    desc: "From planners to decorators, we're a passionate group of professionals.",
  },
];

const Achievements = () => {
  return (
    <div className="w-full bg-pink-50 py-16 px-4 md:px-20">
      {/* Heading */}
      <h2 className="text-center text-3xl md:text-4xl font-bold text-pink-500 mb-4">
        Our Achievements
      </h2>
      <p className="text-center text-gray-600 max-w-3xl mx-auto mb-12">
        One Click Decoration has built a trusted name in the event industry with
        dedication, elegance, and exceptional service.
      </p>

      {/* Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mt-8">
        {achievements.map((item, index) => (
          <div
            key={index}
            className="bg-white shadow-md rounded-xl p-8 text-center border border-gray-100 hover:shadow-2xl transition"
          >
            <div className="flex justify-center mb-4">{item.icon}</div>

            <h3 className="text-pink-600 font-bold text-lg mb-3">
              {item.title}
            </h3>

            <p className="text-gray-600 text-sm leading-relaxed">
              {item.desc}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Achievements;
