import React from 'react';
import ServiceBanner from '../components/ServiceBanner';
import ContactBanner from '../components/ContactBanner';
import Gallerys from '../components/Gallerys';

const Gallery = () => {
  const img = "/birthday/car.jpeg"
  return (
    <div>
      <ServiceBanner title='Gallery' subtitle='Our Recent Work' img={img}/>
      <Gallerys />
      <ContactBanner />
    </div>
  );
};

export default Gallery;
