import React from 'react'
import Nav from './Component/Nav'
import Hero from './Component/Hero'
import TrustedSection from './Component/TrustedSection'
import FeatureSection from './Component/FeatureSection'
import Footer from './Component/Footer'
import CardSection from './Component/CardSection'
import LaptopSection from './Component/LaptopSection'
import AwardsSection from './Component/AwardsSection'
import TestimonialSection from "./Component/TestimonialSection"
const App = () => {
  return (
    <div>
      <Nav />
      <Hero/>
        <TrustedSection/>
        <TestimonialSection />
 
      <AwardsSection />
      <FeatureSection />
       <CardSection />
            <LaptopSection />
      <Footer />
     
    </div>
  )
}

export default App