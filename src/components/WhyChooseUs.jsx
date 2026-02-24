import React from 'react';

const items = [
  {
    title: 'Experienced Team',
    desc: 'Our expert decorators bring years of experience to every occasion.',
  },
  {
    title: 'Custom Themes',
    desc: 'We design personalized themes that match your vision perfectly.',
  },
  {
    title: 'Timely Execution',
    desc: 'Punctuality and perfection are at the heart of our service.',
  },
  {
    title: 'Affordable Packages',
    desc: 'Get premium decoration without compromising your budget.',
  },
  {
    title: 'One-Stop Solution',
    desc: 'From planning to execution, we handle it all seamlessly.',
  },
  {
    title: 'Customer Satisfaction',
    desc: 'Happy clients are our top priority. We go the extra mile.',
  },
];

const WhyChooseUs = () => {
  return (
    <section
      className='relative w-full bg-cover bg-center bg-no-repeat bg-fixed py-20 px-4 md:px-20'
      style={{
        backgroundImage: `url('/home-img/bg.jpg')`,
      }}
    >
      {/* Overlay (same blur-dark look) */}
      <div className='absolute inset-0 bg-black/60'></div>

      <div className='relative z-10 max-w-6xl mx-auto text-center'>
        <h2 className='text-4xl md:text-5xl font-bold text-pink-500'>
          Why Choose Us
        </h2>

        <p className='text-lg text-white mt-4 max-w-3xl mx-auto'>
          At One Click Decoration, we craft unforgettable experiences with
          elegance, creativity, and professionalism.
        </p>

        {/* Cards */}
        <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mt-14'>
          {items.map((item, idx) => (
            <div
              key={idx}
              className='p-8 rounded-2xl bg-pink-100 text-zinc-700 font-semibold shadow-lg hover:scale-105 transition duration-300'
            >
              <h3 className='text-xl text-pink-500 font-bold mb-2'>{item.title}</h3>
              <p className='text-sm leading-relaxed'>{item.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUs;
