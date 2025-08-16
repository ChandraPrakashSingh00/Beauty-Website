import React from "react";
import { FaPlay } from "react-icons/fa";
import HairstyleCopy from "../components/HairstyleCopy";

export default function Hairstyle() {
  return (
    <>
      {/* Whole Section */}
      <section className="w-full bg-purple-50">
        {/* Top Banner */}
        <div className="bg-[#fde7aa] h-[500px] flex flex-col justify-center text-center mt-20 px-4">
          {/* mt-20 pushes content down below nav */}
          <h1 className="text-4xl md:text-5xl font-bold text-black">
            Hairstyle
          </h1>
          <p className="text-gray-800 max-w-2xl mx-auto mt-4">
            I'm a paragraph. Click here to add your own text and edit me. It's
            easy. Just click “Edit Text” or double click me to add your own
            content and make changes to the font. I’m a great place for you to
            tell a story and let your users know a little more about you.
          </p>
        </div>

        {/* Main Content */}
        <div className="max-w-5xl mx-auto bg-white p-6 md:p-8 shadow-lg -mt-10 relative z-10 rounded-lg">
          {/* Big Video/Image */}
          <div className="relative mb-6 overflow-hidden rounded-lg">
            <img
              src="https://media.istockphoto.com/id/1170764333/photo/young-brown-haired-woman-is-touching-softly-owne-hair-hair-care.jpg?s=612x612&w=0&k=20&c=T-4H7toGVtpcW49VNgPiMfV8NC79uP0gINHj-JJkBDg="
              alt="Hair Dry Shampoo"
              className="w-full h-96 object-cover"
            />
            <div className="absolute inset-0 flex flex-col items-center justify-center text-center text-white bg-black bg-opacity-40 p-4">
              <h2 className="text-2xl md:text-3xl font-bold mb-4 drop-shadow-lg">
                Fresh Hair Dry Shampoo Spray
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
                src="https://skuponi.si/Slike/Img_00680982.gif"
                alt="Hair Straightener"
                className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
              />
              <div className="absolute bottom-0 left-0 w-full bg-black bg-opacity-70 text-white px-4 py-2 text-sm font-medium">
                New Hair Straightener is OUT in the Market
              </div>
            </div>

            {/* Card 2 */}
            <div className="relative group overflow-hidden rounded-lg">
              <img
                src="data:image/jpeg;base64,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"
                alt="Hair Products"
                className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
              />
              <div className="absolute bottom-0 left-0 w-full bg-black bg-opacity-70 text-white px-4 py-2 text-sm font-medium">
                Products I can’t live without
              </div>
            </div>

            {/* Card 3 */}
            <div className="relative group overflow-hidden rounded-lg">
              <img
                src="https://media.istockphoto.com/id/1954408024/photo/woman-applying-serum-onto-hair-on-beige-background-closeup.jpg?s=612x612&w=0&k=20&c=giKLgRSq2CPOlDCQtZ2UB9QEQ9XukzHbIp1Paq6F4Dc="
                alt="Hair Vitamin"
                className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
              />
              <div className="absolute bottom-0 left-0 w-full bg-black bg-opacity-70 text-white px-4 py-2 text-sm font-medium">
                Liquid Hair Growth Vitamin
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Copy / Second Section */}
      <HairstyleCopy />
    </>
  );
}
