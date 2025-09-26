import React from 'react'
import HeroSection from '../component/HeroSection'
import About from '../component/About'
import Qualities from '../component/Qualities'
import Menu from '../component/Menu'
import WhoAreWE from '../component/WhoAreWE'
import Team from '../component/Team'
import Reservation from '../component/Reservation'
import Footer from '../component/Footer'
import NotFound from './NotFound'
import Success from './Success'

export default function Home() {
  return (
    <div>
        <HeroSection/>
        <About/>
        <Qualities/>
        <Menu/>
        <WhoAreWE/>
        <Team/>
        <Reservation/>
        <Footer/>
        {/* <NotFound/> */}
        {/* <Success/> */}
    </div>
  )
}
