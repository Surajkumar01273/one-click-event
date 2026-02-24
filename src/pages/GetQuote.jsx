import React from 'react'
import ContactBanner from '../components/ContactBanner'
import ServiceBanner from '../components/ServiceBanner'
import GetContact from '../components/GetContact'

const GetQuote = () => {
  const img = "home-img/contact.jpg"
  return (
    <div>
      <ServiceBanner title="Get-Quote" subtitle="Event Management Company" img={img}/>
      <GetContact />
      <ContactBanner />
    </div>
  )
}

export default GetQuote
