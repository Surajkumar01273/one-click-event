import React from 'react'
import ServiceBanner from '../components/ServiceBanner'
import WhoWeAre from '../components/WhoWeAre'
// import MissionVission from '../components/MissionVission'
import AboutChoose from '../components/AboutChoose'
import ContactBanner from '../components/ContactBanner'

const About = () => {
  const subtitle = "Crafting unforgettable memories with elegance, creativity, and passion."
  const img = "/home-img/about2.jpg"
  return (
    <div>
     <ServiceBanner title="About One Click Decoration" subtitle={subtitle} img={img}/>
     <WhoWeAre hideen="hidden"/>
     {/* <MissionVission /> */}
     <AboutChoose />
     <ContactBanner />
    </div>
  )
}

export default About
