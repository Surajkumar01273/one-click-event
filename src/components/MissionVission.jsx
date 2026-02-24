import React, { useEffect, useRef, useState } from "react";

const MissionVission = () => {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          setVisible(true);
        }
      },
      { threshold: 0.2 }
    );

    if (ref.current) observer.observe(ref.current);

    return () => observer.disconnect();
  }, []);

  return (
    <section className="w-full bg-white py-14 px-4 lg:px-20">
      <h2 className="text-center text-3xl md:text-4xl font-bold text-pink-600 mb-10">
        Our Mission & Vision
      </h2>

      <div
        ref={ref}
        className={`
          max-w-8xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-8
          transition-all duration-700 ease-out
          ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}
        `}
      >
        {/* Mission Card */}
        <div className="bg-pink-50 p-8 rounded-3xl shadow-sm border border-pink-100">
          <h3 className="text-xl font-semibold flex items-center gap-2 mb-3">
            <span className="text-pink-600 text-2xl">🎯</span> Our Mission
          </h3>
          <p className="text-gray-700 leading-relaxed">
            To provide creative, reliable, and customized event decoration
            services that leave a lasting impression.
          </p>
        </div>

        {/* Vision Card */}
        <div className="bg-pink-50 p-8 rounded-3xl shadow-sm border border-pink-100">
          <h3 className="text-xl font-semibold flex items-center gap-2 mb-3">
            <span className="text-yellow-500 text-2xl">🌟</span> Our Vision
          </h3>
          <p className="text-gray-700 leading-relaxed">
            To become the most trusted and loved event decorator in India by
            consistently exceeding expectations.
          </p>
        </div>
      </div>
    </section>
  );
};

export default MissionVission;
