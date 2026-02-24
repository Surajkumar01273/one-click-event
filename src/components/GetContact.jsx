import React, { useState } from "react";
import { motion } from "framer-motion";

export default function GetContact() {
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    eventType: "Birthday",
    message: "",
  });

  // Handle Input Change
  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  // WhatsApp Submit Function
  const handleSubmit = (e) => {
    e.preventDefault();

    const { name, phone, email, eventType, message } = formData;

    // WhatsApp Message Format
    const whatsappMessage = `New Event Inquiry:
Name: ${name}
Phone: ${phone}
Email: ${email}
Event Type: ${eventType}
Message: ${message}`;

    const url = `https://wa.me/8890586054?text=${encodeURIComponent(
      whatsappMessage
    )}`;

    window.open(url, "_blank");
  };

  return (
    <section className="w-full bg-pink-50 py-16 px-4 md:px-10 lg:px-20">
      <h1 className="text-center text-4xl md:text-5xl font-bold text-pink-600 mb-10">
        Plan Your Event
      </h1>

      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-5 gap-10 items-stretch">
        
        {/* LEFT SIDE CARD */}
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5 }}
          className="md:col-span-2 bg-pink-500 text-white rounded-3xl py-10 shadow-xl"
        >
          <h2 className="text-3xl font-bold mb-4 px-10">Book Your Event</h2>
          <p className="text-white/90 leading-relaxed mb-4 px-10">
            Share your requirements and we’ll make your occasion unforgettable!
          </p>
          <img src="home-img/contact.jpg" alt="contact" className="rounded-md p-6" />
        </motion.div>

        {/* RIGHT SIDE FORM */}
        <motion.form
          onSubmit={handleSubmit}
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="md:col-span-3 bg-white rounded-3xl p-8 md:p-10 shadow-lg"
        >
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            
            {/* Name */}
            <div>
              <label className="block font-semibold mb-1">Name *</label>
              <input
                name="name"
                type="text"
                placeholder="Your Name"
                value={formData.name}
                onChange={handleChange}
                required
                className="w-full border border-gray-300 rounded-xl p-3 outline-none focus:border-pink-500 transition"
              />
            </div>

            {/* Phone */}
            <div>
              <label className="block font-semibold mb-1">Phone *</label>
              <input
                name="phone"
                type="text"
                placeholder="Phone Number"
                value={formData.phone}
                onChange={handleChange}
                required
                className="w-full border border-gray-300 rounded-xl p-3 outline-none focus:border-pink-500 transition"
              />
            </div>

            {/* Email */}
            <div>
              <label className="block font-semibold mb-1">Email</label>
              <input
                name="email"
                type="email"
                placeholder="Email Address"
                value={formData.email}
                onChange={handleChange}
                className="w-full border border-gray-300 rounded-xl p-3 outline-none focus:border-pink-500 transition"
              />
            </div>

            {/* Event Type */}
            <div>
              <label className="block font-semibold mb-1">Event Type</label>
              <select
                name="eventType"
                value={formData.eventType}
                onChange={handleChange}
                className="w-full border border-gray-300 rounded-xl p-3 outline-none focus:border-pink-500 transition"
              >
                <option>Birthday</option>
                <option>Anniversary</option>
                <option>Baby Shower</option>
                <option>Wedding</option>
                <option>Corporate Event</option>
              </select>
            </div>
          </div>

          {/* Message */}
          <div className="mt-6">
            <label className="block font-semibold mb-1">
              Message / Requirements
            </label>
            <textarea
              name="message"
              rows="5"
              placeholder="Tell us more about your event..."
              value={formData.message}
              onChange={handleChange}
              className="w-full border border-gray-300 rounded-xl p-3 outline-none focus:border-pink-500 transition"
            ></textarea>
          </div>

          {/* Submit Button */}
          <div className="text-center mt-8">
            <button
              type="submit"
              className="px-10 py-3 bg-pink-600 text-white rounded-xl text-lg font-semibold hover:bg-pink-700 transition shadow-md"
            >
              Submit
            </button>
          </div>
        </motion.form>
      </div>
    </section>
  );
}
