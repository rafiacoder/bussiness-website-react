import React from 'react';

function Technology() {
  return (
    <div className="py-10 px-4 md:px-6 bg-white">
      {/* Section Header */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-6">
        <h2 className="text-2xl md:text-3xl font-bold text-gray-800 mb-2 md:mb-0">Latest Technology</h2>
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
            src="image7.jpg"
            alt="Robotic hand"
            className="w-full h-64 sm:h-72 md:h-80 lg:h-96 object-cover"
          />
          <div className="absolute inset-0 bg-opacity-40 flex flex-col justify-end p-4 sm:p-6 text-white">
            <span className="text-xs sm:text-sm font-semibold mb-1">Technology</span>
            <h3 className="text-lg sm:text-xl md:text-2xl font-bold leading-tight">
              This Will Fundamentally Change the Way You Look at Technology
            </h3>
            <p className="text-xs sm:text-sm mt-1">akbarh | June 28, 2021</p>
          </div>
        </div>

        {/* Right Article Card */}
        <div className="relative flex-1 rounded-lg overflow-hidden">
          <img
            src="image8.jpg"
            alt="3D printed mesh"
            className="w-full h-64 sm:h-72 md:h-80 lg:h-96 object-cover"
          />
          <div className="absolute inset-0 bg-opacity-30 flex flex-col justify-end p-4 sm:p-6 text-white">
            <span className="text-xs sm:text-sm font-semibold mb-1">Technology</span>
            <h3 className="text-lg sm:text-xl md:text-2xl font-bold leading-tight">
              Technology Changed My Life. Here's My Story
            </h3>
            <p className="text-xs sm:text-sm mt-1">akbarh | June 28, 2021</p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Technology;
