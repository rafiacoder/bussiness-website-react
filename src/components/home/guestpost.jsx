import React from 'react'

function Guestpost() {
    return (
         <div className="py-10 px-4 md:px-6 bg-white">
      {/* Section Header */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-6">
        <h2 className="text-2xl md:text-3xl font-bold text-gray-800 mb-2 md:mb-0">Guest Posts</h2>
        <p className="text-blue-600 font-semibold flex items-center text-sm md:text-base hover:underline">
          View All
          <span className="ml-1">→</span>
        </p>
      </div>

      {/* Article Cards Container */}
      <div className="flex flex-col md:flex-row gap-6">
        {/* Left Article Card */}
        <div className="relative flex-1 rounded-lg overflow-hidden">
          <img
            src="image14.jpg"
            alt="Robotic hand"
            className="w-full h-64 sm:h-72 md:h-80 lg:h-96 object-cover"
          />
          <div className="absolute inset-0 bg-opacity-40 flex flex-col justify-end p-4 sm:p-6 text-white">
            <span className="text-xs sm:text-sm font-semibold mb-1">Guest post | health</span>
            <h3 className="text-lg sm:text-xl md:text-2xl font-bold leading-tight">
              How Health Businesses Can Survive in a Post Coronaconomy
            </h3>
            <p className="text-xs sm:text-sm mt-1">akbarh | June 28, 2021</p>
          </div>
        </div>

        {/* Right Article Card */}
        <div className="relative flex-1 rounded-lg overflow-hidden">
          <img
            src="image15.jpg"
            alt="3D printed mesh"
            className="w-full h-64 sm:h-72 md:h-80 lg:h-96 object-cover"
          />
          <div className="absolute inset-0 bg-opacity-30 flex flex-col justify-end p-4 sm:p-6 text-white">
            <span className="text-xs sm:text-sm font-semibold mb-1">Guest post | stock market</span>
            <h3 className="text-lg sm:text-xl md:text-2xl font-bold leading-tight">
             Fact Check: 12 Common Misconceptions About Stock Market
            </h3>
            <p className="text-xs sm:text-sm mt-1">akbarh | June 28, 2021</p>
          </div>
        </div>
      </div>
    </div>

    )
}

export default Guestpost
