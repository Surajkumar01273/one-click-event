import React, { useRef } from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import 'swiper/css';
import 'swiper/css/navigation';
import { Autoplay, Navigation } from 'swiper/modules';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { FaAngleLeft, FaAngleRight } from "react-icons/fa";

const categories = [
  { title: 'Birthday-Decoration', img: '/birthday/birthday7.jpg', link: '/birthday-decoration' },
  { title: 'Anniversary-Decoration', img: '/anniversary/anniversary2.webp', link: '/anniversary-decoration' },
  { title: 'Baby Shower-Decoration', img: '/baby/baby4.jpeg', link: '/baby-shower-decoration' },
  { title: 'Haldi Decoration', img: '/haldi/haldi4.jpg', link: '/haldi-decoration' },
  { title: 'Office Decoration', img: '/office/office1.jpg', link: '/' },
  { title: 'Show Room Decoration', img: '/showroom/show-room.jpg', link: '/' },
];

export default function CategorySection() {
  const prevRef = useRef(null);
  const nextRef = useRef(null);

  return (
    <section className='px-4 lg:px-20 py-10 relative mt-10'>
      {/* Custom Arrows */}
      {/* <div className='absolute -top-3 left-4 md:left-20 z-10 bg-purple-500 p-2 rounded-full cursor-pointer text-2xl text-white hover:text-black' ref={prevRef}>
       <FaAngleLeft />
      </div>
      <div className='absolute -top-3 right-4 md:right-20 z-10 bg-purple-500 p-2 rounded-full cursor-pointer text-2xl text-white hover:text-black' ref={nextRef}>
        <FaAngleRight />
      </div> */}

      <Swiper
        spaceBetween={20}
        loop
        autoplay={{ delay: 3000, disableOnInteraction: false }}
        navigation={{ prevEl: prevRef.current, nextEl: nextRef.current }}
        onBeforeInit={(swiper) => {
          // Connect navigation buttons after swiper initialization
          swiper.params.navigation.prevEl = prevRef.current;
          swiper.params.navigation.nextEl = nextRef.current;
        }}
        breakpoints={{
          0: { slidesPerView: 1 },
          640: { slidesPerView: 2 },
          768: { slidesPerView: 3 },
          1024: { slidesPerView: 4 },
        }}
        modules={[Autoplay, Navigation]}
      >
        {categories.map((item, i) => (
          <SwiperSlide key={i}>
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1, duration: 0.5 }}
              viewport={{ once: true }}
              className='relative bg-white rounded-2xl shadow-lg overflow-hidden cursor-pointer group'
            >
              <Link to={item.link}>
                <img
                  src={item.img}
                  alt={item.title}
                  className='w-full h-110 object-cover transition-all duration-700 group-hover:scale-110 group-hover:rotate-3'
                />
                <div className='absolute bottom-0 left-0 w-full bg-black/50 text-white text-lg text-center py-3 font-semibold backdrop-blur-sm'>
                  {item.title}
                </div>
              </Link>
            </motion.div>
          </SwiperSlide>
        ))}
      </Swiper>
    </section>
  );
}
