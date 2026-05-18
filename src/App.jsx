import React from 'react'
import Navbar from './Components/Navbar'
import HeroSection from './Components/HeroSection'
import Cardsection from './Components/HowWorkSection'
import ChooseSection from './Components/ChooseSection'
import ServeSection from './Components/ServeSection'
import FaqSection from './Components/FaqSection'
import FooterSection from './Components/FooterSection'



const App = () => {
    return (
        <div>
            <Navbar />
            <HeroSection />
            <Cardsection />
            <ChooseSection />
            <ServeSection />
            <FaqSection />
            <FooterSection />
        </div>
    )
}

export default App
