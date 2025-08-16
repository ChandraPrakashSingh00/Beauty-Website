import React from "react";
import {
  FaYoutube,
  FaInstagram,
  FaFacebookF,
  FaPinterestP,
} from "react-icons/fa";

export default function Contact() {
  return (
    <section className="w-full bg-gray-100">
      {/* Top Banner */}
      <div className="bg-[#fde7aa] h-[500px] flex flex-col justify-center items-center text-center mt-20">
        <h1 className="text-6xl font-bold text-black">Contact</h1>
        <p className="text-xl text-black mt-4">
          Hey you, Keep in touch!
        </p>
      </div>

      {/* White Card Content */}
      <div className="flex justify-center -mt-28">
        <div className="bg-white shadow-xl rounded-lg overflow-hidden max-w-6xl w-full">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-0">
            {/* Left Side - Form */}
            <div className="p-8 md:p-10">
              <h2 className="text-3xl font-bold text-black mb-6">
                Drop Me a Line
              </h2>

              <form className="space-y-5">
                {/* Name Fields */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium mb-1">
                      First name *
                    </label>
                    <input
                      type="text"
                      className="w-full border border-gray-300 p-3 rounded focus:outline-none focus:ring-2 focus:ring-purple-200"
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-1">
                      Last name *
                    </label>
                    <input
                      type="text"
                      className="w-full border border-gray-300 p-3 rounded focus:outline-none focus:ring-2 focus:ring-purple-200"
                      required
                    />
                  </div>
                </div>

                {/* Email & Phone */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium mb-1">
                      Email *
                    </label>
                    <input
                      type="email"
                      className="w-full border border-gray-300 p-3 rounded focus:outline-none focus:ring-2 focus:ring-purple-200"
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-1">Phone</label>
                    <input
                      type="tel"
                      className="w-full border border-gray-300 p-3 rounded focus:outline-none focus:ring-2 focus:ring-purple-200"
                    />
                  </div>
                </div>

                {/* Message */}
                <div>
                  <label className="block text-sm font-medium mb-1">Message</label>
                  <textarea
                    rows="3"
                    className="w-full border border-gray-300 p-3 rounded focus:outline-none focus:ring-2 focus:ring-purple-200"
                  ></textarea>
                </div>

                {/* Submit Button */}
                <button
                  type="submit"
                  className="w-full bg-purple-200 hover:bg-purple-300 text-black font-bold py-3 rounded-md text-lg transition-transform transform hover:scale-105"
                >
                  Send
                </button>
              </form>

              {/* Contact Info */}
              <div className="grid grid-cols-3 mt-10 text-sm gap-4">
                <div>
                  <p className="font-semibold">General</p>
                  <p>info@mysite.com</p>
                  <p>123-456-7890</p>
                </div>
                <div>
                  <p className="font-semibold">Press</p>
                  <p>press@mysite.com</p>
                  <p>123-456-7890</p>
                </div>
                <div>
                  <p className="font-semibold">Collaborations</p>
                  <p>collab@mysite.com</p>
                  <p>123-456-7890</p>
                </div>
              </div>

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

            {/* Right Side - Image */}
            <div className="w-full h-full">
              <img
                src="https://images.pexels.com/photos/3764015/pexels-photo-3764015.jpeg"
                alt="Contact"
                className="w-full h-full object-cover"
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
              © 2035 by Leo Beauty. Powered and secured by{" "}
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
