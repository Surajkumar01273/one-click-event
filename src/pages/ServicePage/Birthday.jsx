import React from 'react'
import Service from '../../components/Service'
import { birthdayServiceData } from '../../data'
import ContactBanner from '../../components/ContactBanner'
import ServiceBanner from '../../components/ServiceBanner'

const Birthday = () => {
  const img = "/birthday/birthday2.jpg"
  return (
    <div>
      <ServiceBanner title="Birthday Decoration" subtitle="Best Events Planner in your City" img={img}/>
      <Service serviceData={birthdayServiceData} title='Birthday Decoration' hideen="hidden"/>
      <ContactBanner />
    </div>
  )
}

export default Birthday



// import React from 'react';
// import { motion } from 'framer-motion';

// const categories = [
//   {
//     title: 'Birthday-Decoration',
//     img: '/home-img/birthday.avif',
//   },
//   {
//     title: 'Anniversary-Decoration',
//     img: '/home-img/anniversary.jpg',
//   },
//   {
//     title: 'Baby Shower-Decoration',
//     img: '/home-img/babyShower.webp',
//   },
//   {
//     title: 'Haldi-Decoration',
//     img: '/home-img/haldi.jpg',
//   },
//   {
//     title: 'Mehendi-Decoration',
//     img: '/home-img/mehendi.jpg',
//   },
//   {
//     title: 'Engagement-Decoration',
//     img: '/home-img/engagement.jpg',
//   },
//   {
//     title: 'Festival-Decoration',
//     img: '/home-img/temple.jpg',
//   },
//   {
//     title: 'Banquet Hall-Decoration',
//     img: '/home-img/banquet.jpeg',
//   },
//   {
//     title: 'Room-Decoration',
//     img: '/home-img/ballon-ceiling.jpg',
//   },
// ];

// const DecorationCategory = () => {
//   return (
//     <div className='w-full px-4 lg:px-20 py-10'>
//       <div
//         className='
//           grid 
//           grid-cols-2 
//           sm:grid-cols-3 
//           lg:grid-cols-9 
//           gap-4 
//           place-items-center
//         '
//       >
//         {categories.map((cat, index) => (
//           <motion.div
//             key={index}
//             initial={{ opacity: 0, y: 70 }}          // bottom to top
//             whileInView={{ opacity: 1, y: 0 }}
//             transition={{ duration: 0.6, delay: index * 0.05 }}
//             viewport={{ once: true }}
//             className='
//               bg-white 
//               shadow-md 
//               rounded-xl 
//               overflow-hidden 
//               w-full 
//               max-w-[180px]
//               h-46
//               cursor-pointer 
//               transform 
//               transition 
//               hover:scale-105 
//               hover:shadow-lg
//             '
//           >
//             <img
//               src={cat.img}
//               alt={cat.title}
//               className='h-32 w-full object-cover'
//             />
//             <div className='py-3 text-center'>
//               <p className='text-sm font-semibold text-gray-700 px-1'>
//                 {cat.title}
//               </p>
//             </div>
//           </motion.div>
//         ))}
//       </div>
//     </div>
//   );
// };

// export default DecorationCategory;


