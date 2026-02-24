import React from 'react'
import DecorationCategory from '../components/DecorationCategory'
import WhoWeAre from '../components/WhoWeAre';
// import MissionVission from '../components/MissionVission'
import Service from '../components/Service'
import {birthdayData, Anniversary, baby, mehendi, haldi} from '../data'
import Achievements from '../components/Achievements'
import WhyChooseUs from '../components/WhyChooseUs'
import Moment from '../components/Moment'
import Hero from '../components/Hero'
import FaqSection from '../components/FaqSection'
import MapSection from '../components/MapSection'
import SearchTag from '../components/SearchTag'
import ContactSection from '../components/ContactSection'
import Testimonial from '../components/Testimonial'

const Home = () => {
  return (
    <div>
      <Hero />
     <DecorationCategory />
     <WhoWeAre />
     {/* <MissionVission /> */}
     <Service serviceData={birthdayData} title='Birthday Decoration' link='/birthday-decoration'/>
     <Service serviceData={Anniversary} title='Anniversary Decoration' link='/anniversary-decoration'/>
     <Service serviceData={baby} title='Baby Shower Decoration' link='/baby-shower-decoration'/>
     <Service serviceData={mehendi} title='Mehendi Decoration'/>
     <Service serviceData={haldi} title='Haldi Decoration'/>
     <Achievements />
     <WhyChooseUs />
     <FaqSection />
     {/* <ContactSection /> */}
     {/* <MapSection /> */}
     <Testimonial />
     <Moment />
     <SearchTag />
     

    </div>
  )
}

export default Home
