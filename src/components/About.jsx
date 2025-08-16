import React from "react";
import { FaPlay } from "react-icons/fa";

export default function About() {
  return (
    <section className="bg-[#f7f3fa] py-12 flex justify-center">
      <div className="w-full max-w-4xl bg-white rounded-lg overflow-hidden shadow-sm">
        {/* Heading */}
        <h2 className="text-center text-2xl md:text-3xl font-bold mb-8">
          About Me
        </h2>

        {/* Image Section */}
        <div className="relative w-full h-72 md:h-[400px] overflow-hidden">
          <img
            src="https://livart.co.in/wp-content/uploads/2023/05/Beauty-Business-Basics-Blog-Image-1024x682.jpg"
            alt="Beauty Vlog"
            className="w-full h-full object-cover"
          />
          {/* Overlay */}
          <div className="absolute inset-0 bg-black bg-opacity-30 flex flex-col justify-center items-center text-center px-4">
            <h3 className="text-white font-bold text-lg md:text-xl mb-2">
              Your #1 Beauty Vlog
            </h3>
            <button className="flex items-center gap-2 bg-white/80 text-black px-4 py-2 rounded-full text-sm font-medium hover:bg-white transition">
              <FaPlay className="text-xs" />
              Play Video
            </button>
          </div>
        </div>

        {/* Yellow Description Box */}
        <div className="bg-[#fde7aa] text-center px-6 py-8">
          <p className="text-sm md:text-base leading-relaxed max-w-2xl mx-auto text-gray-800">
            I'm a paragraph. Click here to add your own text and edit me. It’s easy. Just click
            “Edit Text” or double click me to add your own content and make changes to the font.
            I’m a great place for you to tell a story and let your users know a little more about
            you.
          </p>
          <button className="mt-6 px-5 py-2 rounded-full bg-[#f0d4f7] text-black font-medium text-sm shadow hover:scale-105 transition">
            Read More
          </button>
        </div>

        {/* Bottom Tabs */}
        <div className="grid grid-cols-3 text-center font-semibold text-lg">
          <div className="bg-[#f7f3fa] py-4">Hairstyle</div>
          <div className="bg-[#e8d5f7] py-4">Makeup</div>
          <div className="bg-[#f7f3fa] py-4">Skincare</div>
        </div>
      </div>
    </section>
  );
}
