import React from 'react';
import { FaWhatsapp } from 'react-icons/fa';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';

const Service = ({ serviceData, title, link, hideen}) => {

  return (
    <div className='w-full px-4 lg:px-20 py-10'>
      {/* Header */}
      <div className='flex justify-between items-center mb-6'>
        <h2 className='text-3xl font-bold bg-gradient-to-r from-pink-500 to-purple-600 bg-clip-text text-transparent'>
          {title}
        </h2>

        <Link to={link}>
          <button className={`text-pink-600 font-semibold hover:underline ${hideen} cursor-pointer`}>
            View More
          </button>
        </Link>
      </div>

      {/* Cards */}
      <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6'>
        {serviceData.map((item, index) => (
          <motion.div
            key={item.id}
            initial={{ opacity: 0, y: 80 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            viewport={{ once: true }}
            className='
              group relative shadow-2xl rounded-tl-lg rounded-br-lg rounded-tr-4xl rounded-bl-4xl p-5 transition-all duration-700 overflow-hidden 
              bg-gradient-to-br from-pink-900 to-pink-600
              hover:shadow-2xl hover:backdrop-blur-md hover:bg-white/20 hover:border-pink-400
            '
          >
            {/* Image */}
            <div className=''>
              <img
                src={item.img}
                alt={item.title}
                className='w-full h-85 object-cover rounded-tl-lg rounded-br-lg rounded-tr-2xl rounded-bl-2xl transition duration-700 group-hover:scale-110'
              />
            </div>

            {/* Call Now Button */}
            <a href='tel:+918890586054'>
              <button
                className='absolute bg-gradient-to-r from-pink-600 to-purple-600 
                text-white cursor-pointer hidden group-hover:block py-2 px-4 
                top-5 left-5 rounded-lg font-bold shadow-lg'
              >
                Call Now
              </button>
            </a>

            {/* Bottom Content */}
            <div
              className='
                p-5 text-center rounded-tl-lg rounded-br-lg rounded-tr-4xl rounded-bl-4xl mt-4 
                bg-gradient-to-r from-pink-100 to-pink-100 shadow-sm transition-all duration-700 group-hover:scale-90
              '
            >
              <h3 className='font-semibold text-xl mb-4 text-gray-700 drop-shadow'>
                {item.title}
              </h3>
              <a href='tel:+918890586054'>
                <button
                  className='
                  w-full flex justify-center items-center gap-2 
                  bg-gradient-to-r from-pink-600 to-purple-600 
                  text-white py-2 rounded-full hover:opacity-90 transition cursor-pointer
                '
                >
                  Call Now
                </button>
              </a>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
};

export default Service;
