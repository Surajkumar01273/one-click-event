import React from 'react'
import Service from '../../components/Service'
import { babyService } from '../../data'
import ContactBanner from '../../components/ContactBanner'
import ServiceBanner from '../../components/ServiceBanner'

const Baby = () => {
  const img = "/baby/baby2.jpg"
  return (
    <div>
      <ServiceBanner title="Baby Decoration" subtitle="Best Events Planner in your City" img={img}/>
      <Service serviceData={babyService} title='Baby Shower Decoration' hideen="hidden"/>
      <ContactBanner />
    </div>
  )
}

export default Baby
