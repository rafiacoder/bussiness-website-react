import React from 'react'
import Homebody from './homebody'
import Subscribe from './subscribe'
import StockMarket from './stockmarket'
import Technology from './technology'
import Politics from './politics'
import Autohealth from './auto-health'
import Guestpost from './guestpost'


function Home() {
    return (
         <>
         <Homebody/>
         <Subscribe/>
         <StockMarket/>
         <Technology/>
         <Politics/>
         <Autohealth/>
         <Guestpost/>
         </>
    )
}

export default Home
