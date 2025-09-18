import React from "react";
import { Link, useNavigate } from "react-router-dom";

function Shockingnew() {
  const navigate = useNavigate();

  return (
    <div className="bg-gray-100 min-h-screen">
      {/* Hero Section */}
      <section className="relative rounded-lg h-64 sm:h-80 md:h-[400px] lg:h-[500px] overflow-hidden">
        <img
          src="handshake.jpg"
          alt="Stock Market"
          className="h-full w-full object-cover rounded-lg"
        />
        <div className="absolute bottom-4 sm:bottom-6 md:bottom-10 left-4 sm:left-6 md:left-10 text-black">
          <span className="bg-gray-700 text-white text-xs sm:text-sm md:text-sm font-semibold px-2 sm:px-3 py-1 rounded opacity-80 hover:opacity-100 transition">
            Stock Market
          </span>
          <h1 className="text-base sm:text-lg md:text-3xl font-bold mt-2 sm:mt-3">
            <Link
              to="/firstpage"
              className="hover:underline hover:text-blue-600 transition"
            >
              15 Shocking Elon Musk Tweets About <br />
              Stock Market
            </Link>
          </h1>
          <p className="text-gray-300 text-xs sm:text-sm mt-1">akdarh | June 28, 2021</p>
        </div>
      </section>

      {/* Article Content */}
      <section className="max-w-4xl mx-auto py-6 sm:py-10 px-4 sm:px-6 lg:px-8 bg-white rounded-lg shadow-md mt-6">
        {/* Previous Button */}
        <button
          onClick={() => navigate(-1)}
          className="mb-6 text-blue-600 font-semibold hover:bg-blue-50 px-3 py-1 rounded transition"
        >
          &larr; Previous
        </button>

        {/* Article Header */}
        <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-gray-900 mb-3">
          15 Shocking Elon Musk Tweets About Stock Market
        </h1>
        <div className="flex flex-wrap items-center text-xs sm:text-sm text-gray-500 mb-6 sm:mb-8 gap-x-2">
          <a href="#" className="hover:underline">Leave a Comment</a>
          <span>/</span>
          <a href="#" className="hover:underline">Stock Market</a>
          <span>/</span>
          <span>By akbarh</span>
        </div>

        {/* Article Body */}
        <div className="space-y-6">
          <h2 className="text-lg sm:text-xl md:text-2xl font-bold text-gray-800">Cursus iaculis etiam in</h2>
          <p className="text-sm sm:text-base md:text-lg text-gray-700">
            In nullam donec sem sed consequat scelerisque nibh amet, massa egestas risus, 
            gravida vel amet, imperdiet volutpat rutrum sociis quis velit, commodo enim aliquet.
          </p>
          <p className="text-sm sm:text-base md:text-lg text-gray-700">
            Nunc volutpat tortor libero at augue mattis neque, suspendisse aenean praesent sit habitant 
            laoreet felis lorem nibh diam faucibus viverra penatibus donec etiam sem consectetur 
            vestibulum purus non arcu suspendisse ac nibh tortor, eget elementum lacus, libero sem 
            viverra elementum.
          </p>

          {/* Blockquote */}
          <blockquote className="border-l-4 border-gray-300 pl-4 sm:pl-6 italic text-sm sm:text-base md:text-lg text-gray-600 my-6 sm:my-8">
            Nulla pharetra, massa feugiat nisi, tristique nisi, adipiscing dignissim sit magna nibh 
            purus erat nulla enim id consequat faucibus luctus volutpat senectus montes.
            <p className="mt-2">Lorem Ipsum</p>
          </blockquote>

          {/* Second Section */}
          <h2 className="text-lg sm:text-xl md:text-2xl font-bold text-gray-800">Magna enim, convallis ornare</h2>
          <p className="text-sm sm:text-base md:text-lg text-gray-700">
            Sollicitudin bibendum nam turpis non cursus eget euismod egestas sem nunc amet, tellus at 
            duis suspendisse commodo lectus accumsan id cursus facilisis nunc eget elementum non ut 
            elementum et facilisi dui ac viverra sollicitudin lobortis luctus sociis sed massa 
            accumsan amet sed massa lectus id dictum morbi ullamcorper.
          </p>
        </div>
      </section>
    </div>
  );
}

export default Shockingnew;
