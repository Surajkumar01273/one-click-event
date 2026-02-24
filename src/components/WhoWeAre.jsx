import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';

export default function WhyChooseUs({hideen}) {
  return (
    <section className="w-full bg-white py-14 px-4 lg:px-20">
      <div className="max-w-8xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-10 items-center">
        {/* LEFT: Text content */}
        <div className="order-2 md:order-1">
          <p className="text-xl md:text-3xl font-medium text-pink-500 mb-3">
            Welcome to <span className="text-purple-900 font-semibold">One Click Decoration</span>
          </p>

          <h2 className="text-2xl md:text-5xl lg:text-5xl font-extrabold text-[#1f1f1f] leading-tight mb-6">
            Best Event Management Company in Noida
          </h2>

          <p className="text-gray-600 text-md md:text-lg max-w-2xl leading-relaxed mb-8">
            At <span className="font-semibold">One Click Decoration</span>, is a leading event decoration and planning company in India, delivering complete event management services that turn your ideas into memorable experiences. With over 10 years of expertise and 3000+ successful events, we specialize in creating stunning and seamless celebrations for weddings, birthdays, anniversaries, baby showers, corporate events, and more. Recognized as one of the top event planners in Delhi, Noida, Gurugram, and nearby locations, our team ensures every detail is handled with perfection, making your event beautiful, stress-free, and truly unforgettable.
          </p>

          <Link to='/about' className={`${hideen}`}>
          <button className={`inline-flex ml-18 text-xl cursor-pointer items-center gap-3 bg-[#d9537a] text-white px-6 py-3 rounded-full shadow-md hover:shadow-lg transition`}>
            Read More
          </button>
          </Link>
        </div>

        {/* RIGHT: Image with decorative pink card behind */}
        <div className="relative order-1 md:order-2 flex justify-center md:justify-end">

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            className="relative z-20"
          >
            <div className="relative w-full">
              {/* BACK PINK CARD EXACT STYLE */}
              <div className="absolute -top-6 lg:-top-8 left-6 lg:left-6 w-[95%] h-[350px] lg:h-[95%] bg-pink-600 rounded-sm z-0"></div>

              {/* FRONT IMAGE EXACT STYLE */}
              <img
                src={'/home-img/about2.jpg'}
                alt="Event setup"
                className="relative md:-left-8 z-10 w-full lg:w-[600px] h-[300px] lg:h-[500px] shadow-lg object-cover"
              />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
