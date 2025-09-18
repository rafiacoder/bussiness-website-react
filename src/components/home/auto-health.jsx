import React from 'react'
import Automobile from './automobile'
import Health from './health'
function Autohealth() {
    return (
         <div className="flex flex-col md:flex-row gap-6 p-4">
      {/* Left: Automobile */}
      <div className="flex-1">
        <Automobile />
      </div>

      {/* Right: Health */}
      <div className="flex-1">
        <Health />
      </div>
    </div>
    )
}

export default Autohealth
