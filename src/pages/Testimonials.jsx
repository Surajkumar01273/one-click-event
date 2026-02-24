import React from 'react';
import ServiceBanner from '../components/ServiceBanner';
import ContactBanner from '../components/ContactBanner';
import Testimonial from '../components/Testimonial';

const Testimonials = () => {
  const img =  "/home-img/banquet.jpeg"
  return (
    <div>
      <ServiceBanner title='Testimonials' subtitle="Our Customers Reviews" img={img}/>
      <Testimonial />
      <ContactBanner />
    </div>
  );
};

export default Testimonials;
