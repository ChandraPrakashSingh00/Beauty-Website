import React from "react";
import { FaPlay } from "react-icons/fa";

export default function ExclusiveProTips() {
  return (
    <section className="w-full bg-purple-50">
      {/* Top Banner */}
      <div className="relative">
        <div className="bg-[#fde7aa] pt-32 pb-20 text-center shadow-md rounded-t-lg max-w-[110%] -mx-[5%]">
          <h1 className="text-4xl md:text-5xl font-bold text-black">
            Exclusive Pro Tips
          </h1>
        </div>
      </div>

      {/* Main Section */}
      <div className="max-w-5xl mx-auto bg-white p-6 md:p-8 shadow-lg rounded-b-lg relative z-10">
        {/* Gap between heading and content */}
        <div className="mt-6">
          {/* Big Image/Video Section */}
          <div className="relative mb-8 overflow-hidden rounded-lg">
            <img
              src="https://c02.purpledshub.com/uploads/sites/41/2019/09/GettyImages-934877872-c-f00fc93.jpg?w=1029&webp=1"
              alt="Curly Hair"
              className="w-full h-96 object-cover"
            />
            <div className="absolute top-4 right-4 bg-white text-black text-sm px-3 py-1 rounded-full shadow">
              Subscribe $4.99/month
            </div>
            <div className="absolute inset-0 flex flex-col items-center justify-center text-center text-white bg-black bg-opacity-30 p-4">
              <h2 className="text-2xl md:text-3xl font-bold mb-4 drop-shadow-lg">
                Curly Hair Don’t Care
              </h2>
              <div className="flex gap-3 flex-wrap justify-center">
                <button className="flex items-center gap-2 bg-white text-black px-5 py-2 rounded-full shadow hover:bg-gray-100 transition">
                  <FaPlay size={14} />
                  Watch Preview
                </button>
                <button className="bg-purple-200 text-black px-5 py-2 rounded-full shadow hover:bg-purple-300 transition">
                  Subscribe $4.99/mo.
                </button>
              </div>
            </div>
          </div>

          {/* Three Small Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-12">
            {/* Card 1 */}
            <div className="relative group overflow-hidden rounded-lg">
              <img
                src="https://m.media-amazon.com/images/I/61d3ALq8NKL.jpg"
                alt="Green Tea Hair Mask"
                className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
              />
              <div className="absolute bottom-0 left-0 w-full bg-black bg-opacity-70 text-white px-4 py-2 text-sm font-medium flex justify-between items-center">
                <span>Green Tea Deep Conditioning Mask is a Life Changer</span>
                <span className="font-bold">$</span>
              </div>
            </div>

            {/* Card 2 */}
            <div className="relative group overflow-hidden rounded-lg">
              <img
                src="https://m.media-amazon.com/images/I/61OgEE4P9hL._UF1000,1000_QL80_.jpg"
                alt="Eucalyptus Hair Gel"
                className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
              />
              <div className="absolute bottom-0 left-0 w-full bg-black bg-opacity-70 text-white px-4 py-2 text-sm font-medium flex justify-between items-center">
                <span>Eucalyptus Control Gel in New Exotic Fragrances</span>
                <span className="font-bold">$</span>
              </div>
            </div>

            {/* Card 3 */}
            <div className="relative group overflow-hidden rounded-lg">
              <img
                src="https://mamaearth.in/blog/wp-content/uploads/2023/03/unnamed-14.webp"
                alt="Coconut Hair Cream"
                className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
              />
              <div className="absolute bottom-0 left-0 w-full bg-black bg-opacity-70 text-white px-4 py-2 text-sm font-medium flex justify-between items-center">
                <span>Coconut Moisturizer Curly Hair Dream</span>
                <span className="font-bold">$</span>
              </div>
            </div>
          </div>

          {/* Email Subscription Section */}
          <div className="bg-[#fde7aa] py-10 px-6 text-center rounded-lg shadow-inner">
            <h3 className="text-lg md:text-xl font-semibold text-black">
              For Beauty Secrets and Tips
            </h3>
            <p className="text-lg md:text-xl font-bold mb-6">
              Join My Mailing List
            </p>

            <form className="max-w-md mx-auto">
              <label
                htmlFor="email"
                className="block text-left text-sm font-medium text-black mb-1"
              >
                Email *
              </label>
              <input
                type="email"
                id="email"
                placeholder="Enter your email"
                className="w-full border border-gray-300 rounded p-2 mb-3 focus:outline-none focus:ring-2 focus:ring-purple-300"
                required
              />
              <div className="flex items-center mb-4 text-left">
                <input
                  id="subscribeCheckbox"
                  type="checkbox"
                  className="mr-2"
                />
                <label htmlFor="subscribeCheckbox" className="text-sm">
                  Yes, subscribe me to your newsletter. *
                </label>
              </div>
              <button
                type="submit"
                className="bg-purple-200 hover:bg-purple-300 transition px-8 py-2 rounded text-lg font-bold"
              >
                Subscribe
              </button>
            </form>

            <p className="text-xs mt-6 text-gray-600">
              © 2025 by Lea Beauty. Powered and secured by Wix
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
