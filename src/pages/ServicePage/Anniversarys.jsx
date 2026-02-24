import React from 'react'
import Service from '../../components/Service'
import { AnniversaryService } from '../../data'
import ServiceBanner from '../../components/ServiceBanner'
import ContactBanner from '../../components/ContactBanner'

const Anniversarys = () => {
  const img = "/anniversary/anniversary4.jpg"
  return (
    <div>
      <ServiceBanner title="Anniversary Decoration" subtitle="Best Events Planner in your City" img={img}/>
      <Service serviceData={AnniversaryService} title='Anniversary Decoration' hideen="hidden"/>
      <ContactBanner />
    </div>
  )
}

export default Anniversarys;
