import React, { useState, useEffect, useRef } from 'react';
import { motion } from "framer-motion";

const testimonials = [
  {
    id: 1,
    image: '/home-img/banquet.jpeg',
    text: 'The boxes went off really well and were very well appreciated. Thank you sooo much.',
    name: 'ANIKITA SHARMA',
  },
  {
    id: 2,
    image: '/home-img/engagement.jpg',
    text: 'Amazing experience! Everything was beautifully arranged and delivered on time.',
    name: 'KRITIKA VERMA',
  },
  {
    id: 3,
    image: '/baby/baby4.jpeg',
    text: 'Very professional team. The decoration was exactly as promised. Loved it!',
    name: 'NIKHIL CHAUHAN',
  },
  {
    id: 4,
    image: '/baby/baby5.jpg',
    text: 'Outstanding service. Highly impressed and definitely recommended!',
    name: 'PRIYA SONI',
  },
];

export default function Testimonial() {
  const [index, setIndex] = useState(0);
  const [isMobile, setIsMobile] = useState(window.innerWidth < 768);

  const [inView, setInView] = useState(false);
  const sectionRef = useRef(null);

  const nextSlide = () => {
    setIndex((prev) => (prev + 1) % testimonials.length);
  };

  // Auto slide
  useEffect(() => {
    const timer = setInterval(nextSlide, 4000);
    return () => clearInterval(timer);
  }, []);

  // Detect screen resize
  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth < 768);
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  // Intersection Observer (first time animation)
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          setInView(true);
          observer.disconnect();
        }
      },
      { threshold: 0.2 }
    );

    if (sectionRef.current) observer.observe(sectionRef.current);

    return () => observer.disconnect();
  }, []);

  const getSlides = () => {
    if (isMobile) {
      return [testimonials[index]];
    }
    return [
      testimonials[index],
      testimonials[(index + 1) % testimonials.length],
    ];
  };

  const slides = getSlides();

  return (
    <motion.div
      ref={sectionRef}
      initial={{ opacity: 0, y: 80 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 1, ease: "easeOut" }}
      className='w-full bg-pink-50 py-10 px-4 lg:px-20'
    >
      {/* Title */}
      <h2 className='text-pink-500 text-left text-3xl lg:text-5xl font-serif tracking-[6px] mb-10'>
        Testimonials
      </h2>

      <div className='max-w-8xl mx-auto overflow-hidden'>
        {/* SLIDER */}
        <div className='flex gap-10 transition-all duration-700'>
          {slides.map((item) => (
            <div key={item.id} className='min-w-full md:min-w-[50%]'>
              <img
                src={item.image}
                className='w-full h-[320px] md:h-[420px] object-cover rounded-lg transition-all duration-700 hover:scale-110'
              />

              <p className='text-zinc-600 text-xl md:text-2xl mt-5 leading-relaxed'>
                {item.text}
              </p>

              <p className='text-pink-500 text-2xl md:text-3xl mt-4 font-serif'>
                {item.name}
              </p>
            </div>
          ))}
        </div>

        {/* VIEW ALL */}
        {/* <div className='mt-6 md:mt-10 text-left'>
          <a
            href='#'
            className='text-yellow-500 text-xl md:text-2xl font-serif underline-offset-4 hover:underline'
          >
            VIEW ALL ⟶
          </a>
        </div> */}
      </div>
    </motion.div>
  );
}
