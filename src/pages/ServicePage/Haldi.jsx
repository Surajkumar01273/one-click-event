import React from 'react'
import ServiceBanner from '../../components/ServiceBanner'
import Service from '../../components/Service'
import ContactBanner from '../../components/ContactBanner'
import { haldiService } from '../../data'

const Haldi = () => {
  const img = "/haldi/haldi3.jpg"
  return (
    <div>
      <ServiceBanner title="Haldi Decoration" subtitle="Best Events Planner in your City" img={img}/>
      <Service serviceData={haldiService} title='Haldi Decoration' hideen="hidden"/>
      <ContactBanner />
    </div>
  )
}

export default Haldi
