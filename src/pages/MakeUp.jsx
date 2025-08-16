import React from "react";
import { FaPlay } from "react-icons/fa";
import MakeUpCopy from '../components/MakeupCopy'

export default function Makeup() {
  return (

    <>
    <section className="w-full bg-[#f8f4ff]">
      {/* Top Banner */}
      <div className="bg-[#fde7aa] h-[500px] flex flex-col justify-center text-center mt-20 px-4">
        <h1 className="text-4xl md:text-5xl font-bold text-black">
          Makeup
        </h1>
        <p className="text-gray-800 max-w-2xl mx-auto mt-4">
          I'm a paragraph. Click here to add your own text and edit me. It’s
          easy. Just click “Edit Text” or double click me to add your own
          content and make changes to the font. I’m a great place for you to
          tell a story and let your users know a little more about you.
        </p>
      </div>

      {/* Main Content */}
      <div className="max-w-5xl mx-auto bg-white p-6 md:p-8 shadow-lg -mt-10 relative z-10 rounded-lg">
        {/* Big Image with Overlay */}
        <div className="relative mb-6 overflow-hidden rounded-lg">
          <img
            src="https://images.pexels.com/photos/3764012/pexels-photo-3764012.jpeg"
            alt="Makeup Kit"
            className="w-full h-96 object-cover"
          />
          <div className="absolute inset-0 flex flex-col items-center justify-center text-center text-white bg-black bg-opacity-40 p-4">
            <h2 className="text-2xl md:text-3xl font-bold mb-4 drop-shadow-lg">
              Minute Makeup Kit
            </h2>
            <button className="flex items-center gap-2 bg-white text-black px-5 py-2 rounded-full shadow hover:bg-gray-100 transition">
              <FaPlay size={14} />
              Play Video
            </button>
          </div>
        </div>

        {/* Three Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {/* Card 1 */}
          <div className="relative group overflow-hidden rounded-lg">
            <img
              src="https://images.pexels.com/photos/1377034/pexels-photo-1377034.jpeg"
              alt="Find the Right Foundation"
              className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
            />
            <div className="absolute bottom-0 left-0 w-full bg-black bg-opacity-70 text-white px-4 py-2 text-sm font-medium">
              Find the Right Foundation
            </div>
          </div>

          {/* Card 2 */}
          <div className="relative group overflow-hidden rounded-lg">
            <img
              src="https://images.pexels.com/photos/3764015/pexels-photo-3764015.jpeg"
              alt="Contour & Brightening Power"
              className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
            />
            <div className="absolute bottom-0 left-0 w-full bg-black bg-opacity-70 text-white px-4 py-2 text-sm font-medium">
              Contour & Brightening Power
            </div>
          </div>

          {/* Card 3 */}
          <div className="relative group overflow-hidden rounded-lg">
            <img
              src="https://images.pexels.com/photos/3764016/pexels-photo-3764016.jpeg"
              alt="Matching Your Concealer"
              className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
            />
            <div className="absolute bottom-0 left-0 w-full bg-black bg-opacity-70 text-white px-4 py-2 text-sm font-medium">
              Matching Your Concealer
            </div>
          </div>
        </div>
      </div>
    </section>
  
   <MakeUpCopy/>
    </>
  );
}
