import React from "react";
import {
  FaYoutube,
  FaInstagram,
  FaFacebookF,
  FaPinterestP,
} from "react-icons/fa";

export default function About() {
  return (
    <section className="w-full bg-gray-100">
      {/* Top Banner - Full Height Yellow Like Hairstyle */}
      <div className="bg-[#fde7aa] h-[500px] flex flex-col justify-center items-center text-center mt-20">
        <h1 className="text-6xl font-bold text-black">About</h1>
        <p className="text-xl text-black mt-4">
          Welcome to My Beautiful World
        </p>
      </div>

      {/* White Card Content */}
      <div className="flex justify-center -mt-28">
        <div className="bg-white shadow-xl rounded-lg overflow-hidden max-w-6xl w-full">
          {/* About Content */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 p-10">
            {/* Left Text */}
            <div className="flex flex-col justify-center max-w-md mx-auto">
              <h2 className="text-4xl font-bold text-black mb-4">
                Hi, I’m Lea Ronald
              </h2>
              <a
                href="#story"
                className="text-black underline mb-6 block font-medium"
              >
                This Is My Story
              </a>
              <p className="text-gray-700 mb-6 leading-relaxed">
                I’m a paragraph. Click here to add your own text and edit me.
                It’s easy. Just click “Edit Text” or double click me to add your
                own content and make changes to the font. Feel free to drag and
                drop me anywhere you like on your page.
              </p>
              <p className="text-gray-700 leading-relaxed">
                This is a great space to write long text about your company and
                your services. You can use this space to go into more detail
                about your business and what makes you different from others.
              </p>

              {/* Social Icons */}
              <div className="mt-10">
                <p className="font-medium text-black">Don’t Forget to Follow</p>
                <div className="flex space-x-6 mt-4 text-black">
                  <a href="#"><FaYoutube size={26} /></a>
                  <a href="#"><FaInstagram size={26} /></a>
                  <a href="#"><FaFacebookF size={26} /></a>
                  <a href="#"><FaPinterestP size={26} /></a>
                </div>
              </div>
            </div>

            {/* Right Image */}
            <div className="flex items-center justify-center">
              <img
                src="/images/about.avif"
                alt="About Lea Ronald"
                className="w-full max-w-md rounded-xl shadow-lg object-cover"
              />
            </div>
          </div>

          {/* Mailing List Section */}
          <div className="bg-[#fde7aa] py-10 px-6 text-center">
            <h3 className="text-2xl md:text-3xl font-bold text-black">
              For Beauty Secrets and Tips
            </h3>
            <p className="text-lg md:text-xl font-medium text-black mt-2">
              Join My Mailing List
            </p>

            <form className="mt-6 max-w-xl mx-auto">
              <input
                type="email"
                placeholder="Enter your email"
                className="w-full border border-gray-400 rounded-md p-3 mb-4 focus:outline-none focus:ring-2 focus:ring-purple-400"
                required
              />

              <div className="flex items-center justify-center mb-4">
                <input
                  type="checkbox"
                  id="subscribe"
                  className="w-4 h-4 mr-2"
                  required
                />
                <label htmlFor="subscribe" className="text-black">
                  Yes, subscribe me to your newsletter. *
                </label>
              </div>

              <button
                type="submit"
                className="w-full bg-purple-200 text-black font-bold py-3 rounded-md text-xl transition-transform transform hover:scale-105"
              >
                Subscribe
              </button>
            </form>

            <p className="text-sm text-black mt-6">
              © 2035 by Lea Beauty. Powered and secured by{" "}
              <a
                href="https://www.wix.com"
                className="underline"
                target="_blank"
                rel="noopener noreferrer"
              >
                Wix
              </a>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
