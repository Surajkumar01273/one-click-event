import React from 'react';
import ServiceBanner from '../../components/ServiceBanner';
import Service from '../../components/Service';
import ContactBanner from '../../components/ContactBanner';
import { mehendiService } from '../../data';

const Mehendi = () => {
  const img = "/mehendi/mehendi1.jpg"
  return (
    <div>
      <ServiceBanner
        title='Mehendi Decoration'
        subtitle='Best Events Planner in your City'
        img={img}
      />
      <Service
        serviceData={mehendiService}
        title='Mehendi Decoration'
        hideen='hidden'
      />
      <ContactBanner />
    </div>
  );
};

export default Mehendi;
