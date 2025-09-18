import React from 'react';

function Subscribe() {
  return (
    <div className="flex flex-col md:flex-row justify-center items-center py-10 px-6 bg-white space-y-6 md:space-y-0 md:space-x-6">
    
      <div className="relative flex-1 bg-blue-600 rounded-lg p-6 md:p-8 text-white overflow-hidden w-full md:w-3/5">

        <div className="absolute top-0 right-0 h-full w-full">
          <svg viewBox="0 0 1440 320" className="absolute top-0 left-0 w-full h-full">
            <path
              fill="#2563EB"
              fillOpacity="1"
              d="M0,192L48,181.3C96,171,192,149,288,154.7C384,160,480,192,576,213.3C672,235,768,245,864,218.7C960,192,1056,128,1152,106.7C1248,85,1344,107,1392,117.3L1440,128L1440,0L1392,0C1344,0,1248,0,1152,0C1056,0,960,0,864,0C768,0,672,0,576,0C480,0,384,0,288,0C192,0,96,0,48,0L0,0Z"
            ></path>
          </svg>
        </div>

        {/* Content */}
        <div className="relative z-10 flex flex-col md:flex-row items-center md:justify-between w-full">
          <div className="flex-1 mb-6 md:mb-0">
            <h3 className="font-bold text-lg mb-2">logoipsum</h3>
            <h2 className="text-2xl md:text-3xl font-bold mb-2">Payment made simple</h2>
            <p className="text-sm md:text-base text-gray-200 pr-0 md:pr-10">
              Id ut vitae lacus, cursus sed augue dui ultricies erat sodales curabitur sit faucibus lectus sed
            </p>
          </div>

          {/* Circle images */}
          <div className="flex items-center space-x-4 mb-6 md:mb-0">
            <div className="w-16 h-16 md:w-20 md:h-20 rounded-full bg-gray-400 border-2 border-white overflow-hidden">
              <img src="user1.png" alt="User 1" className="object-cover w-full h-full" />
            </div>
            <div className="w-16 h-16 md:w-20 md:h-20 rounded-full bg-gray-400 border-2 border-white overflow-hidden -mt-4 md:-mt-10">
              <img src="user2.png" alt="User 2" className="object-cover w-full h-full" />
            </div>
            <div className="w-16 h-16 md:w-20 md:h-20 rounded-full bg-gray-400 border-2 border-white overflow-hidden -mt-8 md:-mt-20">
              <img src="user3.png" alt="User 3" className="object-cover w-full h-full" />
            </div>
          </div>

          {/* Sign up button */}
          <div className="absolute md:relative bottom-2 right-0 md:bottom-auto md:right-auto">
            <button className="bg-white text-blue-600 px-6 py-2 rounded-full font-semibold hover:bg-gray-100 transition mt-2 md:mt-0">
              Sign up for free
            </button>
          </div>
        </div>
      </div>

      {/* Right Section: Newsletter Subscribe */}
      <div className="w-full md:w-2/5 p-6 md:p-8 bg-white rounded-lg">
        <h2 className="text-2xl md:text-3xl font-bold mb-2">Subscribe To Our Newsletter</h2>
        <p className="text-gray-600 text-sm md:text-base mb-4">
          Egestas eu molestie lacus, rhoncus, gravida aliquet sociis vulputate faucibus tristique odio
        </p>
        <div className="flex flex-col sm:flex-row space-y-2 sm:space-y-0 sm:space-x-2">
          <input
            type="email"
            placeholder="Email address"
            className="flex-1 p-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
          <button className="bg-blue-600 text-white px-6 py-3 rounded-md font-semibold hover:bg-blue-700 transition">
            Subscribe
          </button>
        </div>
      </div>
    </div>
  );
}

export default Subscribe;
