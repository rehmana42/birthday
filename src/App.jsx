import React from 'react'
import Hero from './Component/Hero'
import OurStory from './Component/OurStory'
import ThingsOnlyWeUnderstand from './Component/hingsOnlyWeUnderstand'
import ThingsIveNeverToldYou from './Component/ThingsIveNeverToldYou'
import BirthdayEnding from './Component/BirthdayEnding'
import BackgroundMusic from './Component/BackgroundMusic'

const App = () => {
  return (
    <div>
      {/* <BackgroundMusic/> */}
      <Hero/>
      <OurStory/>
      <ThingsOnlyWeUnderstand/>
      <ThingsIveNeverToldYou/>
      <BirthdayEnding/>
    </div>
  )
}

export default App