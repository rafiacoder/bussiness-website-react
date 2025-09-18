import React from "react";
import { Link } from "react-router-dom";

function Homebody() {
  return (
    <section className="min-h-screen flex flex-col md:flex-row p-4 bg-gray-100 gap-4">
      {/* Left Side */}
      <div className="relative flex-1 rounded-lg h-96 md:h-auto">
        <img
          src="handshake.jpg"
          alt="business blog"
          className="h-full w-full object-cover rounded-lg"
        />
        <div className="absolute bottom-4 md:bottom-10 left-4 md:left-10 text-black">
          <button className="bg-gray-700 text-white text-sm font-semibold px-3 py-1 opacity-70 hover:opacity-100 transition">
            Stock Market
          </button>
          <h1 className="text-lg md:text-3xl font-bold mt-2">
            <Link to="/firstpage">
              15 Shocking Elon Musk Tweets About
              <br />
              Stock Market
            </Link>
          </h1>
          <p className="text-gray-300 text-xs md:text-sm mt-1">
            akdarh | June 28, 2021
          </p>
        </div>
      </div>

      {/* Right Side */}
      <div className="flex flex-col flex-1 gap-4">

        {/* Article 1 */}
        <div className="flex flex-col md:flex-row flex-1 bg-white rounded-lg overflow-hidden">
          <img
            src="image1.jpg"
            alt="Technology blog"
            className="w-full md:w-1/2 h-48 md:h-full object-cover"
          />
          <div className="p-4 flex flex-col justify-center">
            <button className="bg-gray-200 text-gray-800 text-sm font-semibold px-3 py-1 w-fit mb-2 hover:bg-gray-800 hover:text-white transition">
              Technology
            </button>
            <h2 className="text-lg font-bold break-words">
              <Link to="/technology">Want a Career in Technology? Make This Your Secret Weapon</Link>
            </h2>
            <p className="text-gray-500 text-sm mt-1">June 28, 2021</p>
          </div>
        </div>

        {/* Article 2 */}
        <div className="flex flex-col md:flex-row flex-1 bg-white rounded-lg overflow-hidden">
          <img
            src="image2.jpg"
            alt="Health blog"
            className="w-full md:w-1/2 h-48 md:h-full object-cover"
          />
          <div className="p-4 flex flex-col justify-center">
            <button className="bg-gray-200 text-gray-800 text-sm font-semibold px-3 py-1 w-fit mb-2 hover:bg-gray-800 hover:text-white transition">
              Health
            </button>
            <h2 className="text-lg font-bold break-words">
              <Link to="/health">The Health Industry Is Changing Fast. Here's How to Keep Pace</Link>
            </h2>
            <p className="text-gray-500 text-sm mt-1">June 28, 2021</p>
          </div>
        </div>

        {/* Article 3 */}
        <div className="flex flex-col md:flex-row flex-1 bg-white rounded-lg overflow-hidden">
          <img
            src="image3.jpg"
            alt="Technology blog"
            className="w-full md:w-1/2 h-48 md:h-full object-cover"
          />
          <div className="p-4 flex flex-col justify-center">
            <button className="bg-gray-200 text-gray-800 text-sm font-semibold px-3 py-1 w-fit mb-2 hover:bg-gray-800 hover:text-white transition">
              Technology
            </button>
            <h2 className="text-lg font-bold break-words">
              <Link to="/technology">Everything You Ever Wanted to Know About Technology</Link>
            </h2>
            <p className="text-gray-500 text-sm mt-1">June 28, 2021</p>
          </div>
        </div>

      </div>
    </section>
  );
}

export default Homebody;
